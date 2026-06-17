import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { inferFulfillmentType } from '@/lib/domain/order-helpers';
import type {
  ActivityEntry,
  AppData,
  Customer,
  InstanceState,
  Order,
  OrderLine,
  OnboardingProgress,
  OperationalOnboardingSections,
  Recipe,
  RecurringTemplate,
  User,
  UserRole,
  WeekdayKey,
  WorkspacePreferences,
} from '@/lib/domain/types';
import { defaultLocale, defaultPreset } from '@/lib/i18n/config';
import { resolveThemePreference } from '@/lib/theme';
import { getDefaultWorkspaceForRole } from '@/lib/workspaces';
import { fallbackDemoPassword, hashPassword } from '@/lib/server/passwords';
import { getRuntimeMode } from '@/lib/server/runtime-mode';
import { getModuleStateMap } from '@/lib/modules';
import { buildDefaultOperationalOnboarding, deriveTeamOnboardingStatus } from '@/lib/server/instance-state';

const seedStorePath = path.join(process.cwd(), 'data', 'seeds', 'demo-store.seed.json');
const runtimeStorePath = path.join(process.cwd(), 'data', 'runtime', 'demo-store.json');
const generationHorizonDays = 10;

function getLineStatus(line: Pick<OrderLine, 'quantity' | 'completedQuantity' | 'lineStatus'>): OrderLine['lineStatus'] {
  if (line.lineStatus === 'cancelled') {
    return 'cancelled';
  }

  const completedQuantity = Math.max(0, Math.min(line.quantity, line.completedQuantity));
  if (completedQuantity <= 0) {
    return 'pending';
  }

  if (completedQuantity >= line.quantity) {
    return 'done';
  }

  return 'in_progress';
}

function isoDateFromDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

function addDays(date: string, days: number) {
  const next = new Date(`${date}T00:00:00Z`);
  next.setUTCDate(next.getUTCDate() + days);
  return isoDateFromDate(next);
}

function weekdayToIndex(day: WeekdayKey) {
  return {
    sun: 0,
    mon: 1,
    tue: 2,
    wed: 3,
    thu: 4,
    fri: 5,
    sat: 6,
  }[day];
}

function normalizeLines(lines: OrderLine[] = []): OrderLine[] {
  return lines.map((line) => {
    const completedQuantity = Math.max(0, Math.min(line.quantity ?? 0, Number(line.completedQuantity ?? 0)));
    const lineStatus = getLineStatus({
      quantity: Number(line.quantity ?? 0),
      completedQuantity,
      lineStatus: (line.lineStatus as OrderLine['lineStatus']) ?? 'pending',
    });

    return {
      ...line,
      quantity: Number(line.quantity ?? 0),
      completedQuantity,
      lineStatus,
    };
  });
}

function normalizeTemplate(template: Partial<RecurringTemplate>): RecurringTemplate {
  const legacyTemplate = template as Partial<RecurringTemplate> & { title?: string; scheduleRule?: string };
  const createdAt = template.createdAt ?? new Date().toISOString();
  const updatedAt = template.updatedAt ?? createdAt;
  const customerLabel = template.customerLabel ?? legacyTemplate.title ?? 'Recurring order';
  const frequency = template.frequency
    ?? (legacyTemplate.scheduleRule?.toLowerCase().includes('every day') ? 'daily' : 'weekly');
  const defaultWeeklyDays = template.weeklyDays && template.weeklyDays.length > 0
    ? template.weeklyDays
    : (legacyTemplate.scheduleRule?.toLowerCase().includes('saturday') ? (['sat'] as WeekdayKey[]) : (['sun'] as WeekdayKey[]));

  return {
    id: template.id ?? `template-${crypto.randomUUID()}`,
    templateType: 'customer_order',
    customerLabel,
    customerPhone: template.customerPhone,
    destinationLabel: template.destinationLabel,
    notes: template.notes,
    frequency,
    weeklyDays: frequency === 'weekly' ? defaultWeeklyDays : [],
    nextOccurrenceDate: template.nextOccurrenceDate ?? addDays(isoDateFromDate(new Date()), 1),
    active: template.active ?? true,
    createdAt,
    updatedAt,
    createdByUserId: template.createdByUserId,
    updatedByUserId: template.updatedByUserId,
    lines: (template.lines ?? []).map((line) => ({
      id: line.id ?? `template-line-${crypto.randomUUID()}`,
      lineType: line.lineType,
      productLabel: line.productLabel,
      quantity: Number(line.quantity ?? 0),
      unit: line.unit || 'pieces',
      note: line.note,
    })),
  };
}

function normalizeRecipe(recipe: Partial<Recipe>): Recipe {
  const createdAt = recipe.createdAt ?? new Date().toISOString();
  const updatedAt = recipe.updatedAt ?? createdAt;

  return {
    id: recipe.id ?? `recipe-${crypto.randomUUID()}`,
    productId: recipe.productId ?? '',
    productVariantId: recipe.productVariantId,
    title: recipe.title?.trim() ?? 'Untitled recipe',
    batchYieldQuantity: recipe.batchYieldQuantity !== undefined ? Number(recipe.batchYieldQuantity) : undefined,
    batchYieldUnit: recipe.batchYieldUnit?.trim() || undefined,
    instructions: recipe.instructions?.trim() || undefined,
    active: recipe.active ?? true,
    createdAt,
    updatedAt,
    createdByUserId: recipe.createdByUserId,
    updatedByUserId: recipe.updatedByUserId,
    lines: (recipe.lines ?? []).map((line) => ({
      id: line.id ?? `recipe-line-${crypto.randomUUID()}`,
      rawMaterialId: line.rawMaterialId,
      rawMaterialLabel: line.rawMaterialLabel,
      quantity: Number(line.quantity ?? 0),
      unit: line.unit?.trim() || 'unit',
      note: line.note?.trim() || undefined,
    })),
  };
}

function normalizeRole(role: string | undefined): UserRole {
  switch (role) {
    case 'owner_admin':
    case 'admin':
      return 'owner_admin';
    case 'shift_lead':
    case 'manager':
      return 'shift_lead';
    case 'kitchen':
    case 'production':
      return 'kitchen';
    case 'sales':
    case 'frontdesk':
    case 'pos':
      return 'sales';
    case 'delivery':
      return 'shift_lead';
    default:
      return 'sales';
  }
}

function normalizeUser(user: Partial<User> & { email?: string; role?: string }, workspaceId: string): User {
  const now = new Date().toISOString();
  const role = normalizeRole(user.role);
  const normalizedRoles = (user.roles ?? [])
    .map((entry) => normalizeRole(entry))
    .filter((entry, index, list) => list.indexOf(entry) === index);
  const roles = normalizedRoles.length > 0 ? normalizedRoles : [role];
  const primaryRole = roles[0] ?? role;
  const createdAt = user.createdAt ?? now;
  const updatedAt = user.updatedAt ?? createdAt;

  return {
    id: user.id ?? `user-${crypto.randomUUID()}`,
    displayName: user.displayName?.trim() || 'Team member',
    loginIdentifier: user.loginIdentifier?.trim() || user.email?.trim() || `user-${crypto.randomUUID()}@local`,
    passwordHash: user.passwordHash || hashPassword(fallbackDemoPassword),
    passwordUpdatedAt: user.passwordUpdatedAt ?? createdAt,
    mustChangePassword: user.mustChangePassword ?? false,
    role: primaryRole,
    roles,
    workspaceId: user.workspaceId ?? workspaceId,
    defaultWorkspace: user.defaultWorkspace ?? user.preferences?.defaultWorkspace ?? getDefaultWorkspaceForRole(primaryRole),
    username: user.username?.trim() || user.loginIdentifier?.trim() || user.email?.trim() || undefined,
    email: user.email?.trim() || undefined,
    phone: user.phone?.trim() || undefined,
    active: user.active ?? true,
    preferences: user.preferences
      ? {
          ...user.preferences,
          theme: user.preferences.theme ? resolveThemePreference(user.preferences.theme, 'system') : undefined,
        }
      : undefined,
    createdAt,
    updatedAt,
  };
}

function normalizeCustomer(customer: Partial<Customer>): Customer {
  const now = new Date().toISOString();
  const createdAt = customer.createdAt ?? now;
  const updatedAt = customer.updatedAt ?? createdAt;
  const preferredContactMethod = customer.preferredContactMethod === 'phone'
    || customer.preferredContactMethod === 'email'
    || customer.preferredContactMethod === 'whatsapp'
    ? customer.preferredContactMethod
    : undefined;

  return {
    id: customer.id ?? `customer-${crypto.randomUUID()}`,
    displayName: customer.displayName?.trim() || 'Draft customer',
    phone: customer.phone?.trim() || undefined,
    email: customer.email?.trim() || undefined,
    preferredContactMethod,
    address: customer.address?.trim() || undefined,
    deliveryNote: customer.deliveryNote?.trim() || undefined,
    internalNote: customer.internalNote?.trim() || undefined,
    active: customer.active ?? true,
    createdAt,
    updatedAt,
    createdByUserId: customer.createdByUserId,
    updatedByUserId: customer.updatedByUserId,
  };
}

function normalizeActivity(activity: Partial<ActivityEntry>): ActivityEntry | null {
  const entityType = activity.entityType;
  const action = activity.action;
  const timestamp = activity.timestamp;
  const summary = activity.summary?.trim();

  if (!activity.id || !activity.entityId || !summary || !timestamp) {
    return null;
  }

  if (!entityType || !['order', 'customer', 'supplier', 'raw_material', 'recipe', 'user'].includes(entityType)) {
    return null;
  }

  if (!action || !['created', 'updated', 'deleted', 'status_changed'].includes(action)) {
    return null;
  }

  return {
    id: activity.id,
    entityType,
    entityId: activity.entityId,
    action,
    summary,
    timestamp,
    userId: activity.userId,
  };
}

function nextOccurrenceDate(template: RecurringTemplate, currentDate: string) {
  if (template.frequency === 'daily') {
    return addDays(currentDate, 1);
  }

  const allowedIndexes = template.weeklyDays.map(weekdayToIndex).sort((left, right) => left - right);
  const next = new Date(`${currentDate}T00:00:00Z`);

  for (let offset = 1; offset <= 14; offset += 1) {
    next.setUTCDate(next.getUTCDate() + 1);
    if (allowedIndexes.includes(next.getUTCDay())) {
      return isoDateFromDate(next);
    }
  }

  return addDays(currentDate, 7);
}

function buildGeneratedOrder(template: RecurringTemplate, productionDate: string): Order {
  const timestamp = new Date().toISOString();
  const fulfillmentType = inferFulfillmentType(template.destinationLabel);

  return {
    id: `order-${template.id}-${productionDate}`,
    source: 'generated',
    status: 'active',
    fulfillmentType,
    customerLabel: template.customerLabel,
    customerPhone: template.customerPhone,
    destinationLabel: template.destinationLabel,
    deliveryProvider: undefined,
    deliveryProviderLabel: undefined,
    deliveryAssignee: undefined,
    promisedTime: undefined,
    dispatchNotes: template.notes,
    dueDate: productionDate,
    productionDate,
    notes: template.notes,
    createdAt: timestamp,
    updatedAt: timestamp,
    createdByUserId: template.createdByUserId,
    updatedByUserId: template.updatedByUserId,
    changedInKitchen: false,
    visibleOnProductionBoard: true,
    templateId: template.id,
    templateTitle: `${template.customerLabel} recurring`,
    generatedOccurrenceDate: productionDate,
    generatedFromTemplate: true,
    templateEdited: false,
    lines: template.lines.map((line) => ({
      id: `line-${crypto.randomUUID()}`,
      lineType: line.lineType,
      productLabel: line.productLabel,
      quantity: line.quantity,
      completedQuantity: 0,
      unit: line.unit,
      lineStatus: 'pending',
      note: line.note,
    })),
  };
}

function ensureGeneratedOrders(data: AppData) {
  const today = isoDateFromDate(new Date());
  const horizon = addDays(today, generationHorizonDays);
  let changed = false;

  for (const template of data.recurringTemplates) {
    if (!template.active) {
      continue;
    }

    while (template.nextOccurrenceDate <= horizon) {
      const existingOrder = data.orders.find(
        (order) => order.templateId === template.id && order.generatedOccurrenceDate === template.nextOccurrenceDate,
      );

      if (!existingOrder) {
        data.orders.push(buildGeneratedOrder(template, template.nextOccurrenceDate));
        changed = true;
      }

      const nextDate = nextOccurrenceDate(template, template.nextOccurrenceDate);
      if (nextDate === template.nextOccurrenceDate) {
        break;
      }

      template.nextOccurrenceDate = nextDate;
      template.updatedAt = new Date().toISOString();
      changed = true;
    }
  }

  if (changed) {
    data.orders = [...data.orders].sort((left, right) =>
      left.productionDate === right.productionDate
        ? right.updatedAt.localeCompare(left.updatedAt)
        : left.productionDate.localeCompare(right.productionDate),
    );
  }

  return changed;
}

function hydrateStore(rawData: AppData): AppData {
  const runtimeMode = getRuntimeMode();
  const environmentType = runtimeMode === 'production'
    ? 'production'
    : runtimeMode === 'pilot'
      ? 'pilot'
      : 'demo';
  const defaultOnboardingProgress: OnboardingProgress = {
    adminAccount: false,
    workspaceBasics: false,
    timezone: false,
    users: false,
    roles: false,
    shifts: false,
    optionalImports: false,
  };
  const preferences: WorkspacePreferences = {
    locale: rawData.preferences?.locale ?? defaultLocale,
    preset: rawData.preferences?.preset ?? defaultPreset,
    operatingMode: rawData.preferences?.operatingMode ?? 'mixed',
    theme: resolveThemePreference(rawData.preferences?.theme, 'system'),
    onboardingCompleted: rawData.preferences?.onboardingCompleted ?? false,
    completedAt: rawData.preferences?.completedAt,
    updatedAt: rawData.preferences?.updatedAt,
  };

  const users = (rawData.users ?? []).map((user) => normalizeUser(user as Partial<User> & { email?: string; role?: string }, rawData.workspace.id));
  const hasAdminUser = users.some((user) => user.active && (user.roles?.includes('owner_admin') || user.role === 'owner_admin'));
  const onboardingCompleted = rawData.preferences?.onboardingCompleted ?? false;
  const existingOperationalOnboarding: Partial<OperationalOnboardingSections> = rawData.instance?.operationalOnboarding ?? {};
  const operationalOnboarding: OperationalOnboardingSections = {
    ...buildDefaultOperationalOnboarding(),
    business: { status: rawData.instance?.onboardingProgress?.workspaceBasics ? 'ready' : 'not_started' },
    customers: { status: (rawData.customers ?? []).length > 0 ? 'ready' : 'not_started' },
    products: { status: (rawData.products ?? []).length > 0 ? 'ready' : 'not_started' },
    recipes: { status: (rawData.recipes ?? []).length > 0 ? 'ready' : 'not_started' },
    delivery: { status: (rawData.destinations ?? []).length > 0 ? 'ready' : 'not_started' },
    shifts: { status: rawData.instance?.onboardingProgress?.shifts || (rawData.shiftLogs ?? []).length > 0 ? 'ready' : 'not_started' },
    initialOrders: { status: (rawData.orders ?? []).length > 0 ? 'ready' : 'not_started' },
    ...existingOperationalOnboarding,
    team: {
      ...existingOperationalOnboarding.team,
      status: deriveTeamOnboardingStatus(users, existingOperationalOnboarding.team),
    },
  };
  const instance: InstanceState = {
    initialized: rawData.instance?.initialized ?? users.length > 0,
    onboardingStatus: rawData.instance?.onboardingStatus
      ?? (onboardingCompleted ? 'completed' : users.length > 0 ? 'in_progress' : 'not_started'),
    demoModeActive: rawData.instance?.demoModeActive ?? runtimeMode === 'demo',
    environmentType: rawData.instance?.environmentType ?? environmentType,
    backupHintAvailable: rawData.instance?.backupHintAvailable ?? false,
    lastRestoreAt: rawData.instance?.lastRestoreAt,
    onboardingProgress: {
      ...defaultOnboardingProgress,
      ...(rawData.instance?.onboardingProgress ?? {}),
      adminAccount: rawData.instance?.onboardingProgress?.adminAccount ?? hasAdminUser,
      workspaceBasics: rawData.instance?.onboardingProgress?.workspaceBasics ?? onboardingCompleted,
      timezone: rawData.instance?.onboardingProgress?.timezone ?? onboardingCompleted,
      users: rawData.instance?.onboardingProgress?.users ?? users.length > 0,
      roles: rawData.instance?.onboardingProgress?.roles ?? hasAdminUser,
    },
    operationalOnboarding,
    operatorOnboardingByUserId: rawData.instance?.operatorOnboardingByUserId ?? {},
    moduleStates: getModuleStateMap(preferences.preset, rawData.instance?.moduleStates),
  };
  const currentUserId = rawData.session?.currentUserId && users.find((user) => user.id === rawData.session.currentUserId && user.active)
    ? rawData.session.currentUserId
    : users.find((user) => user.active)?.id;

  const data: AppData = {
    ...rawData,
    preferences,
    instance,
    session: {
      currentUserId,
      lastLoginAt: rawData.session?.lastLoginAt,
    },
    users,
    customers: (rawData.customers ?? []).map((customer) => normalizeCustomer(customer)),
    recurringTemplates: (rawData.recurringTemplates ?? []).map((template) =>
      normalizeTemplate(template as Partial<RecurringTemplate>),
    ),
    orders: (rawData.orders ?? []).map((order) => ({
      ...order,
      fulfillmentType: order.fulfillmentType ?? inferFulfillmentType(order.destinationLabel),
      deliveryProvider: order.deliveryProvider,
      deliveryProviderLabel: order.deliveryProviderLabel,
      deliveryAssignee: order.deliveryAssignee,
      promisedTime: order.promisedTime,
      dispatchNotes: order.dispatchNotes,
      customerId: order.customerId,
      changedInKitchen: order.changedInKitchen ?? false,
      visibleOnProductionBoard: order.visibleOnProductionBoard ?? true,
      templateId: order.templateId,
      templateTitle: order.templateTitle,
      generatedOccurrenceDate: order.generatedOccurrenceDate ?? order.productionDate,
      generatedFromTemplate: order.generatedFromTemplate ?? order.source === 'generated',
      templateEdited: order.templateEdited ?? false,
      lines: normalizeLines(order.lines),
    })),
    suppliers: (rawData.suppliers ?? []).map((supplier) => ({ ...supplier })),
    rawMaterials: (rawData.rawMaterials ?? []).map((material) => ({ ...material })),
    supplierPriceEntries: (rawData.supplierPriceEntries ?? []).map((entry) => ({ ...entry })),
    recipes: (rawData.recipes ?? []).map((recipe) => normalizeRecipe(recipe as Partial<Recipe>)),
    wipEntries: (rawData.wipEntries ?? []).map((entry) => ({ ...entry })),
    shiftLogs: (rawData.shiftLogs ?? []).map((log) => ({
      ...log,
      shiftNotes: (log.shiftNotes ?? []).map((note) => ({ ...note })),
    })),
    activities: (rawData.activities ?? []).map((activity) => normalizeActivity(activity)).filter((activity): activity is ActivityEntry => Boolean(activity)),
  };

  return data;
}

async function ensureStore() {
  try {
    await readFile(runtimeStorePath, 'utf8');
  } catch {
    await mkdir(path.dirname(runtimeStorePath), { recursive: true });
    await copyFile(seedStorePath, runtimeStorePath);
  }
}

export async function readSeedStore(): Promise<AppData> {
  const raw = await readFile(seedStorePath, 'utf8');
  return JSON.parse(raw) as AppData;
}

export async function reseedRuntimeStore() {
  await mkdir(path.dirname(runtimeStorePath), { recursive: true });
  await rm(runtimeStorePath, { force: true });
  await copyFile(seedStorePath, runtimeStorePath);
}

export async function readStore(): Promise<AppData> {
  await ensureStore();
  const raw = await readFile(runtimeStorePath, 'utf8');
  const data = hydrateStore(JSON.parse(raw) as AppData);
  const generatedChanged = ensureGeneratedOrders(data);

  if (generatedChanged || raw !== JSON.stringify(data, null, 2)) {
    await writeStore(data);
  }

  return data;
}

export async function writeStore(data: AppData) {
  await mkdir(path.dirname(runtimeStorePath), { recursive: true });
  await writeFile(runtimeStorePath, JSON.stringify(data, null, 2), 'utf8');
}
