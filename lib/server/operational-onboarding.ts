import type {
  AppData,
  OnboardingSectionStatus,
  OperationalOnboardingSectionKey,
  OperationalOnboardingSections,
  User,
} from '@/lib/domain/types';
import { buildDefaultOperationalOnboarding, deriveTeamOnboardingStatus } from '@/lib/server/instance-state';

export type OperationalOnboardingChapter = {
  key: OperationalOnboardingSectionKey;
  slug: string;
  titleKey: string;
  purposeKey: string;
  actionKey: string;
  setupHref: string;
  minimum: boolean;
  skippable: boolean;
};

export const operationalOnboardingChapters: OperationalOnboardingChapter[] = [
  {
    key: 'business',
    slug: 'business',
    titleKey: 'onboarding.chapters.business.title',
    purposeKey: 'onboarding.chapters.business.purpose',
    actionKey: 'onboarding.actions.configureBusiness',
    setupHref: '/preferences',
    minimum: true,
    skippable: false,
  },
  {
    key: 'team',
    slug: 'team',
    titleKey: 'onboarding.chapters.team.title',
    purposeKey: 'onboarding.chapters.team.purpose',
    actionKey: 'onboarding.actions.configureTeam',
    setupHref: '/admin/setup/users',
    minimum: false,
    skippable: true,
  },
  {
    key: 'shifts',
    slug: 'shifts',
    titleKey: 'onboarding.chapters.shifts.title',
    purposeKey: 'onboarding.chapters.shifts.purpose',
    actionKey: 'onboarding.actions.reviewShifts',
    setupHref: '/admin/setup/business',
    minimum: false,
    skippable: true,
  },
  {
    key: 'customers',
    slug: 'customers',
    titleKey: 'onboarding.chapters.customers.title',
    purposeKey: 'onboarding.chapters.customers.purpose',
    actionKey: 'onboarding.actions.configureCustomers',
    setupHref: '/customers#new-customer',
    minimum: true,
    skippable: true,
  },
  {
    key: 'products',
    slug: 'products',
    titleKey: 'onboarding.chapters.products.title',
    purposeKey: 'onboarding.chapters.products.purpose',
    actionKey: 'onboarding.actions.configureProducts',
    setupHref: '/admin/setup/products',
    minimum: true,
    skippable: true,
  },
  {
    key: 'recipes',
    slug: 'recipes',
    titleKey: 'onboarding.chapters.recipes.title',
    purposeKey: 'onboarding.chapters.recipes.purpose',
    actionKey: 'onboarding.actions.configureRecipes',
    setupHref: '/admin/setup/recipes',
    minimum: false,
    skippable: true,
  },
  {
    key: 'delivery',
    slug: 'delivery',
    titleKey: 'onboarding.chapters.delivery.title',
    purposeKey: 'onboarding.chapters.delivery.purpose',
    actionKey: 'onboarding.actions.reviewDelivery',
    setupHref: '/admin/setup/business',
    minimum: false,
    skippable: true,
  },
  {
    key: 'initialOrders',
    slug: 'orders',
    titleKey: 'onboarding.chapters.orders.title',
    purposeKey: 'onboarding.chapters.orders.purpose',
    actionKey: 'onboarding.actions.createFirstOrder',
    setupHref: '/orders/new',
    minimum: true,
    skippable: true,
  },
];

const chapterByKey = new Map(operationalOnboardingChapters.map((chapter) => [chapter.key, chapter]));
const chapterBySlug = new Map(operationalOnboardingChapters.map((chapter) => [chapter.slug, chapter]));

export function getOperationalOnboardingChapterBySlug(slug: string) {
  return chapterBySlug.get(slug) ?? null;
}

export function getOperationalOnboardingChapterByKey(key: OperationalOnboardingSectionKey) {
  return chapterByKey.get(key) ?? null;
}

function hasOwnerAdminRole(user: Pick<User, 'role' | 'roles'>) {
  return user.role === 'owner_admin' || user.roles?.includes('owner_admin');
}

function hasUsableBusinessProfile(data: AppData) {
  return Boolean(data.workspace.name.trim()) && data.instance.onboardingProgress.workspaceBasics;
}

function hasUsableCustomer(data: AppData) {
  return data.customers.some((customer) => customer.active && customer.displayName.trim());
}

function hasActiveProduct(data: AppData) {
  return data.products.some((product) => product.active && product.name.trim());
}

function hasRecipeData(data: AppData) {
  return data.recipes.some((recipe) => recipe.active && recipe.productId);
}

function hasDeliveryData(data: AppData) {
  return data.destinations.some((destination) => destination.active && destination.name.trim())
    || data.orders.some((order) => Boolean(order.destinationLabel?.trim()) || order.fulfillmentType !== 'standard');
}

function hasShiftData(data: AppData) {
  return data.instance.onboardingProgress.shifts || data.shiftLogs.length > 0;
}

function hasRealInitialOrder(data: AppData) {
  return data.orders.some((order) => order.source !== 'generated' && order.status !== 'cancelled');
}

function hasStartedSection(data: AppData, key: OperationalOnboardingSectionKey, existing?: OnboardingSectionStatus) {
  if (existing === 'in_progress') {
    return true;
  }

  if (key === 'business') return data.instance.onboardingProgress.workspaceBasics || Boolean(data.workspace.name.trim());
  if (key === 'team') return data.users.length > 1;
  if (key === 'customers') return data.customers.length > 0;
  if (key === 'products') return data.products.length > 0;
  if (key === 'recipes') return data.recipes.length > 0;
  if (key === 'delivery') return data.destinations.length > 0 || data.orders.some((order) => order.fulfillmentType !== 'standard');
  if (key === 'shifts') return data.shiftLogs.length > 0 || data.instance.onboardingProgress.shifts;
  if (key === 'initialOrders') return data.orders.length > 0;
  return false;
}

function deriveReadyStatus(data: AppData, key: OperationalOnboardingSectionKey): OnboardingSectionStatus {
  if (key === 'business') return hasUsableBusinessProfile(data) ? 'ready' : 'not_started';
  if (key === 'team') {
    const activeUsers = data.users.filter((user) => user.active);
    const hasOwner = activeUsers.some(hasOwnerAdminRole);
    return hasOwner ? deriveTeamOnboardingStatus(data.users) : 'not_started';
  }
  if (key === 'customers') return hasUsableCustomer(data) ? 'ready' : 'not_started';
  if (key === 'products') return hasActiveProduct(data) ? 'ready' : 'not_started';
  if (key === 'recipes') return hasRecipeData(data) ? 'ready' : 'not_started';
  if (key === 'delivery') return hasDeliveryData(data) ? 'ready' : 'not_started';
  if (key === 'shifts') return hasShiftData(data) ? 'ready' : 'not_started';
  if (key === 'initialOrders') return hasRealInitialOrder(data) ? 'ready' : 'not_started';
  return 'not_started';
}

export function deriveOperationalOnboardingSections(data: AppData): OperationalOnboardingSections {
  const existing = {
    ...buildDefaultOperationalOnboarding(),
    ...(data.instance.operationalOnboarding ?? {}),
  };
  const derived = { ...existing };

  for (const chapter of operationalOnboardingChapters) {
    const current = existing[chapter.key];
    const readyStatus = deriveReadyStatus(data, chapter.key);
    if (current.status === 'skipped' && readyStatus !== 'ready') {
      derived[chapter.key] = current;
      continue;
    }

    derived[chapter.key] = {
      ...current,
      status: readyStatus === 'ready'
        ? 'ready'
        : hasStartedSection(data, chapter.key, current.status)
          ? 'in_progress'
          : 'not_started',
    };
  }

  return derived;
}

export function getNextOperationalOnboardingChapter(data: AppData) {
  const sections = deriveOperationalOnboardingSections(data);
  return operationalOnboardingChapters.find((chapter) => {
    const status = sections[chapter.key].status;
    return status === 'not_started' || status === 'in_progress';
  }) ?? null;
}

export function getOperationalOnboardingRoute(data: AppData) {
  const nextChapter = getNextOperationalOnboardingChapter(data);
  return nextChapter ? `/admin/onboarding/${nextChapter.slug}` : '/admin/onboarding/summary';
}

export function getOperationalOnboardingProgress(data: AppData) {
  const sections = deriveOperationalOnboardingSections(data);
  const ready = operationalOnboardingChapters.filter((chapter) => sections[chapter.key].status === 'ready');
  const skipped = operationalOnboardingChapters.filter((chapter) => sections[chapter.key].status === 'skipped');
  const incomplete = operationalOnboardingChapters.filter((chapter) => {
    const status = sections[chapter.key].status;
    return status === 'not_started' || status === 'in_progress';
  });
  const minimumReady = operationalOnboardingChapters
    .filter((chapter) => chapter.minimum)
    .every((chapter) => {
      const status = sections[chapter.key].status;
      return status === 'ready' || status === 'skipped';
    });

  return {
    sections,
    ready,
    skipped,
    incomplete,
    minimumReady,
    readyCount: ready.length,
    totalCount: operationalOnboardingChapters.length,
    nextChapter: incomplete[0] ?? null,
  };
}
