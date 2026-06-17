'use server';

import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getCurrentUserContext, loggedOutSessionValue, sessionUserCookieName } from '@/lib/server/auth';
import { getPersistenceGateway, readSeedAppData, readAppData, readPersistence, mutateAppData } from '@/lib/server/persistence';
import { hashPassword, verifyPassword } from '@/lib/server/passwords';
import { isSupportedLocale, isSupportedPreset, localeCookieName, supportedLocales, presetCookieName, supportedPresets } from '@/lib/i18n/config';
import { themeCookieName } from '@/lib/theme';
import { getDefaultWorkspaceForRole, isPrimaryWorkspaceSurface } from '@/lib/workspaces';
import { getRuntimeMode, isNonProductionMode } from '@/lib/server/runtime-mode';
import type { AppData, EnvironmentType, OperationalOnboardingSections } from '@/lib/domain/types';
import { detectInstanceGatewayState, shouldRouteToEntryGateway } from '@/lib/server/instance-entry';
import { buildUninitializedLocalInstance } from '@/lib/server/instance-state';
import { getOperationalOnboardingProgress, getOperationalOnboardingRoute } from '@/lib/server/operational-onboarding';

const supportedThemes = ['light', 'dark', 'system'] as const;
const supportedOperatingModes = ['pickup', 'delivery', 'mixed'] as const;
const supportedPreferenceWorkspaces = ['timeline', 'orders', 'customers', 'production', 'handoff', 'admin'] as const;
const sessionMaxAgeSeconds = 60 * 60 * 24 * 14;
const persistence = getPersistenceGateway();

function revalidateAllWorkspaces() {
  revalidatePath('/');
  revalidatePath('/timeline');
  revalidatePath('/orders');
  revalidatePath('/customers');
  revalidatePath('/production');
  revalidatePath('/handoff');
  revalidatePath('/preferences');
  revalidatePath('/admin/setup');
  revalidatePath('/login');
}

function slugifyUsername(value: string) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9._-]/g, '')
    .slice(0, 40);
}

function nextBootstrapStep(current: number, direction: 'next' | 'back' | 'stay') {
  if (direction === 'back') {
    return Math.max(1, current - 1);
  }

  if (direction === 'stay') {
    return current;
  }

  return Math.min(3, current + 1);
}

function isRestorableBackupShape(value: unknown): value is AppData {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Partial<AppData>;
  return Boolean(
    candidate.workspace
    && candidate.preferences
    && Array.isArray(candidate.users)
    && Array.isArray(candidate.orders),
  );
}

function getActivationEnvironmentType(): EnvironmentType {
  const runtimeMode = getRuntimeMode();
  if (runtimeMode === 'production') {
    return 'production';
  }
  if (runtimeMode === 'pilot') {
    return 'pilot';
  }
  return 'dev';
}

function buildInitialOperationalOnboarding(now: string): OperationalOnboardingSections {
  return {
    business: { status: 'ready', updatedAt: now },
    team: { status: 'not_started' },
    customers: { status: 'not_started' },
    products: { status: 'not_started' },
    recipes: { status: 'not_started' },
    delivery: { status: 'not_started' },
    shifts: { status: 'not_started' },
    initialOrders: { status: 'not_started' },
  };
}

function clearDemoOperationalRecordsForRealInstance(data: AppData) {
  const ownerAdmin = data.users.find((user) => user.active && (user.role === 'owner_admin' || user.roles?.includes('owner_admin')))
    ?? data.users.find((user) => user.role === 'owner_admin' || user.roles?.includes('owner_admin'));

  data.users = ownerAdmin ? [ownerAdmin] : [];
  data.customers = [];
  data.destinations = [];
  data.products = [];
  data.suppliers = [];
  data.rawMaterials = [];
  data.supplierPriceEntries = [];
  data.recipes = [];
  data.recurringTemplates = [];
  data.orders = [];
  data.wipEntries = [];
  data.shiftLogs = [];
  data.activities = [];
}

export async function resetLocalRuntimeDataAction() {
  if (!isNonProductionMode()) {
    redirect('/entry?error=' + encodeURIComponent('Local instance reset is disabled in production mode.'));
  }

  const seedData = await readSeedAppData();
  await mutateAppData(buildUninitializedLocalInstance(seedData));
  const cookieStore = await cookies();
  cookieStore.set(sessionUserCookieName, loggedOutSessionValue, { path: '/', maxAge: sessionMaxAgeSeconds, sameSite: 'lax' });
  revalidateAllWorkspaces();
  redirect('/entry?saved=instance-reset');
}

export async function launchDemoModeAction() {
  if (!isNonProductionMode()) {
    redirect('/entry?error=' + encodeURIComponent('Demo launch is disabled in production mode.'));
  }

  const data = await readSeedAppData();
  await mutateAppData({
    ...data,
    instance: {
      ...data.instance,
      demoModeActive: true,
      initialized: true,
      onboardingStatus: 'completed',
      environmentType: 'demo',
    },
    preferences: {
      ...data.preferences,
      onboardingCompleted: true,
    },
    session: { currentUserId: undefined, lastLoginAt: undefined },
  });
  const cookieStore = await cookies();
  cookieStore.set(sessionUserCookieName, loggedOutSessionValue, { path: '/', maxAge: sessionMaxAgeSeconds, sameSite: 'lax' });
  revalidateAllWorkspaces();
  redirect('/login?redirectTo=/?demo=1');
}

export async function recoverLocalAdminAccessAction() {
  if (!isNonProductionMode()) {
    redirect('/entry?error=' + encodeURIComponent('Local recovery is disabled in production mode.'));
  }

  const context = await readPersistence();
  const data = context.raw;
  const now = new Date().toISOString();
  const adminUser = context.users.list().find((user) => user.role === 'owner_admin' || user.roles?.includes('owner_admin'));

  if (!adminUser) {
    redirect('/entry?error=' + encodeURIComponent('No admin account found. Use restore or guided activation.'));
  }

  const temporaryPassword = 'skoss-local-admin';
  const recoveredAdmin = {
    ...adminUser,
    passwordHash: hashPassword(temporaryPassword),
    passwordUpdatedAt: now,
    mustChangePassword: true,
    active: true,
    updatedAt: now,
  };
  await persistence.write(({ users, instance }) => {
    users.upsert(recoveredAdmin);
    instance.setInitialized(true, data.preferences.onboardingCompleted ? 'completed' : 'in_progress');
    instance.updateOnboardingProgress({ adminAccount: true });
    instance.setSessionUser(undefined);
  });

  const cookieStore = await cookies();
  cookieStore.set(sessionUserCookieName, loggedOutSessionValue, { path: '/', maxAge: sessionMaxAgeSeconds, sameSite: 'lax' });
  revalidateAllWorkspaces();
  redirect(`/entry?saved=recovered&recoveryUser=${encodeURIComponent(adminUser.loginIdentifier)}`);
}

export async function resetLocalUsersAndCredentialsAction() {
  if (!isNonProductionMode()) {
    redirect('/entry?error=' + encodeURIComponent('Local session clear is disabled in production mode.'));
  }

  await persistence.write(({ instance }) => {
    instance.setSessionUser(undefined);
  });

  const cookieStore = await cookies();
  cookieStore.set(sessionUserCookieName, loggedOutSessionValue, { path: '/', maxAge: sessionMaxAgeSeconds, sameSite: 'lax' });
  revalidateAllWorkspaces();
  redirect('/entry?saved=session-cleared');
}

export async function restoreInstanceFromBackupAction(formData: FormData) {
  const uploaded = formData.get('backupFile');
  if (!(uploaded instanceof File) || uploaded.size <= 0) {
    redirect('/entry?error=' + encodeURIComponent('Select a backup file first.'));
  }

  const rawText = await uploaded.text();
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    redirect('/entry?error=' + encodeURIComponent('Backup file must be valid JSON.'));
  }

  if (!isRestorableBackupShape(parsed)) {
    redirect('/entry?error=' + encodeURIComponent('Backup structure is not valid for this SKOSS version.'));
  }

  const restoredData = parsed;
  restoredData.instance = {
    ...(restoredData.instance ?? (await readSeedAppData()).instance),
    initialized: true,
    backupHintAvailable: true,
    lastRestoreAt: new Date().toISOString(),
  };
  await mutateAppData(restoredData);
  revalidateAllWorkspaces();
  redirect('/entry?saved=restored');
}

export async function saveOnboardingPreferencesAction(formData: FormData) {
  const data = await readAppData();
  const businessName = String(formData.get('businessName') ?? '').trim();
  const locale = String(formData.get('locale') ?? '');
  const preset = String(formData.get('preset') ?? '');
  const operatingMode = String(formData.get('operatingMode') ?? '');
  const theme = String(formData.get('theme') ?? '');
  const redirectTo = String(formData.get('redirectTo') ?? '/');

  if (!businessName) {
    redirect(`${redirectTo.startsWith('/admin/setup') ? '/admin/setup' : '/'}?error=${encodeURIComponent('Add a business name to continue.')}`);
  }

  if (!isSupportedLocale(locale) || !supportedLocales.includes(locale)) {
    redirect(`${redirectTo.startsWith('/admin/setup') ? '/admin/setup' : '/'}?error=${encodeURIComponent('Choose a supported language.')}`);
  }

  if (!isSupportedPreset(preset) || !supportedPresets.includes(preset)) {
    redirect(`${redirectTo.startsWith('/admin/setup') ? '/admin/setup' : '/'}?error=${encodeURIComponent('Choose a supported preset.')}`);
  }

  if (!supportedOperatingModes.includes(operatingMode as (typeof supportedOperatingModes)[number])) {
    redirect(`${redirectTo.startsWith('/admin/setup') ? '/admin/setup' : '/'}?error=${encodeURIComponent('Choose how you usually operate.')}`);
  }

  if (!supportedThemes.includes(theme as (typeof supportedThemes)[number])) {
    redirect(`${redirectTo.startsWith('/admin/setup') ? '/admin/setup' : '/'}?error=${encodeURIComponent('Choose an appearance theme.')}`);
  }

  const now = new Date().toISOString();
  const nextWorkspace = {
    ...data.workspace,
    name: businessName,
  };
  const nextPreferences: AppData['preferences'] = {
    locale,
    preset,
    operatingMode: operatingMode as (typeof supportedOperatingModes)[number],
    theme: theme as (typeof supportedThemes)[number],
    onboardingCompleted: true,
    completedAt: data.preferences.completedAt ?? now,
    updatedAt: now,
  };
  const nextInstance: AppData['instance'] = {
    ...data.instance,
    initialized: true,
    onboardingStatus: 'completed',
    onboardingProgress: {
      ...data.instance.onboardingProgress,
      workspaceBasics: true,
      timezone: true,
    },
  };

  await persistence.write(({ instance }) => {
    instance.updateWorkspace(nextWorkspace);
    instance.updatePreferences(nextPreferences);
    instance.setInitialized(nextInstance.initialized, nextInstance.onboardingStatus);
    instance.updateOnboardingProgress(nextInstance.onboardingProgress);
  });

  const cookieStore = await cookies();
  cookieStore.set(localeCookieName, locale, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  cookieStore.set(presetCookieName, preset, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  cookieStore.set(themeCookieName, theme, { path: '/', maxAge: 31536000, sameSite: 'lax' });

  revalidatePath('/');
  revalidatePath('/admin/setup');
  revalidatePath('/timeline');
  revalidatePath('/orders');
  revalidatePath('/production');
  revalidatePath('/handoff');

  if (redirectTo.startsWith('/admin/setup')) {
    redirect('/admin/setup?saved=preferences');
  }

  redirect('/?welcome=1');
}

export async function saveBootstrapStepAction(formData: FormData) {
  const data = await readAppData();
  const step = Number(formData.get('step') ?? 1);
  const intent = String(formData.get('intent') ?? 'next') as 'next' | 'back' | 'stay' | 'launch' | 'skip';
  const isRequiredStep = step === 1 || step === 2;

  data.instance.initialized = true;
  data.instance.onboardingStatus = 'in_progress';

  if (intent === 'skip' && isRequiredStep) {
    redirect(`/bootstrap?step=${step}&error=${encodeURIComponent('This step is required before launch.')}`);
  }

  if (step === 1) {
    const displayName = String(formData.get('adminDisplayName') ?? '').trim();
    const username = slugifyUsername(String(formData.get('adminUsername') ?? ''));
    const email = String(formData.get('adminEmail') ?? '').trim();
    const phone = String(formData.get('adminPhone') ?? '').trim();
    const password = String(formData.get('adminPassword') ?? '').trim();

    if (!displayName || !username || !password) {
      redirect('/bootstrap?step=1&error=' + encodeURIComponent('Add full name, username, and password.'));
    }

    if (username.length < 3) {
      redirect('/bootstrap?step=1&error=' + encodeURIComponent('Username must be at least 3 characters.'));
    }

    const now = new Date().toISOString();
    const existingAdmin = data.users.find((user) => user.role === 'owner_admin' || user.roles?.includes('owner_admin'));
    const duplicate = data.users.find(
      (user) => user.id !== existingAdmin?.id && user.loginIdentifier.toLowerCase() === username,
    );
    if (duplicate) {
      redirect('/bootstrap?step=1&error=' + encodeURIComponent('Username is already in use.'));
    }

    if (existingAdmin) {
      existingAdmin.displayName = displayName;
      existingAdmin.loginIdentifier = username;
      existingAdmin.username = username;
      existingAdmin.passwordHash = hashPassword(password);
      existingAdmin.passwordUpdatedAt = now;
      existingAdmin.active = true;
      existingAdmin.email = email || undefined;
      existingAdmin.phone = phone || undefined;
      existingAdmin.role = 'owner_admin';
      existingAdmin.roles = existingAdmin.roles?.includes('owner_admin')
        ? existingAdmin.roles
        : ['owner_admin', ...(existingAdmin.roles ?? []).filter((role) => role !== 'owner_admin')];
      existingAdmin.updatedAt = now;
    } else {
      data.users.push({
        id: `user-${crypto.randomUUID()}`,
        displayName,
        loginIdentifier: username,
        username,
        passwordHash: hashPassword(password),
        passwordUpdatedAt: now,
        mustChangePassword: false,
        role: 'owner_admin',
        roles: ['owner_admin'],
        email: email || undefined,
        phone: phone || undefined,
        workspaceId: data.workspace.id,
        defaultWorkspace: 'admin',
        active: true,
        preferences: {
          defaultWorkspace: 'admin',
        },
        createdAt: now,
        updatedAt: now,
      });
    }

    data.instance.onboardingProgress.adminAccount = true;
    data.instance.onboardingProgress.users = true;
    data.instance.onboardingProgress.roles = true;
  }

  if (step === 2) {
    const businessName = String(formData.get('businessName') ?? '').trim();
    const timezone = String(formData.get('timezone') ?? '').trim();
    const locale = String(formData.get('locale') ?? '').trim();
    const preset = String(formData.get('preset') ?? '').trim();
    const operatingMode = String(formData.get('operatingMode') ?? '').trim();
    const theme = String(formData.get('theme') ?? '').trim();
    const dataMode = String(formData.get('dataMode') ?? 'real_clean').trim();

    if (dataMode !== 'real_clean') {
      redirect('/bootstrap?step=2&error=' + encodeURIComponent('Use the entry gateway for demo or restore. Real activation creates a clean instance.'));
    }

    if (!businessName) {
      redirect('/bootstrap?step=2&error=' + encodeURIComponent('Business name is required.'));
    }

    data.workspace.name = businessName;
    data.workspace.timezone = timezone || data.workspace.timezone;
    data.preferences.locale = isSupportedLocale(locale) ? locale : data.preferences.locale;
    data.preferences.preset = isSupportedPreset(preset) ? preset : data.preferences.preset;
    if (supportedOperatingModes.includes(operatingMode as (typeof supportedOperatingModes)[number])) {
      data.preferences.operatingMode = operatingMode as (typeof supportedOperatingModes)[number];
    }
    if (supportedThemes.includes(theme as (typeof supportedThemes)[number])) {
      data.preferences.theme = theme as (typeof supportedThemes)[number];
    }
    data.instance.onboardingProgress.workspaceBasics = true;
    data.instance.onboardingProgress.timezone = Boolean(data.workspace.timezone);
    data.instance.operationalOnboarding = {
      ...(data.instance.operationalOnboarding ?? buildInitialOperationalOnboarding(new Date().toISOString())),
      business: { status: 'ready', updatedAt: new Date().toISOString() },
    };
  }

  if (intent === 'launch') {
    if (!data.instance.onboardingProgress.adminAccount) {
      redirect('/bootstrap?step=2&error=' + encodeURIComponent('Create an admin before launch.'));
    }
    if (!data.instance.onboardingProgress.workspaceBasics) {
      redirect('/bootstrap?step=2&error=' + encodeURIComponent('Save workspace basics before launch.'));
    }

    const now = new Date().toISOString();
    clearDemoOperationalRecordsForRealInstance(data);
    data.preferences.onboardingCompleted = true;
    data.preferences.completedAt = data.preferences.completedAt ?? now;
    data.preferences.updatedAt = now;
    data.instance.onboardingStatus = 'completed';
    data.instance.demoModeActive = false;
    data.instance.environmentType = getActivationEnvironmentType();
    data.instance.operationalOnboarding = buildInitialOperationalOnboarding(now);
    data.session.currentUserId = undefined;
    await persistence.write(({ raw, instance, users }) => {
      instance.updateInstanceState(data.instance);
      instance.updateWorkspace(data.workspace);
      instance.updatePreferences(data.preferences);
      instance.updateSessionState(data.session);
      users.replaceAll(data.users);
      raw.customers = data.customers;
      raw.destinations = data.destinations;
      raw.products = data.products;
      raw.suppliers = data.suppliers;
      raw.rawMaterials = data.rawMaterials;
      raw.supplierPriceEntries = data.supplierPriceEntries;
      raw.recipes = data.recipes;
      raw.recurringTemplates = data.recurringTemplates;
      raw.orders = data.orders;
      raw.wipEntries = data.wipEntries;
      raw.shiftLogs = data.shiftLogs;
      raw.activities = data.activities;
    });
    revalidateAllWorkspaces();
    redirect('/login?redirectTo=/admin/onboarding/intro');
  }

  await persistence.write(({ instance, users }) => {
    instance.updateInstanceState(data.instance);
    instance.updateWorkspace(data.workspace);
    instance.updatePreferences(data.preferences);
    instance.updateSessionState(data.session);
    users.replaceAll(data.users);
  });
  revalidateAllWorkspaces();
  if (intent === 'skip') {
    redirect(`/bootstrap?step=${Math.min(3, step + 1)}&saved=progress`);
  }

  const nextStep = nextBootstrapStep(step, intent === 'back' ? 'back' : intent === 'stay' ? 'stay' : 'next');
  redirect(`/bootstrap?step=${nextStep}&saved=progress`);
}

export async function saveUserPreferencesAction(formData: FormData) {
  const context = await readPersistence();
  const data = context.raw;
  const { currentUser } = await getCurrentUserContext(data);

  if (!currentUser) {
    redirect('/login?error=missing-user');
  }

  const locale = String(formData.get('locale') ?? '');
  const theme = String(formData.get('theme') ?? '');
  const defaultWorkspaceValue = String(formData.get('defaultWorkspace') ?? '');

  if (!isSupportedLocale(locale) || !supportedLocales.includes(locale)) {
    redirect('/preferences?error=' + encodeURIComponent('Choose a supported language.'));
  }

  if (!supportedThemes.includes(theme as (typeof supportedThemes)[number])) {
    redirect('/preferences?error=' + encodeURIComponent('Choose an appearance theme.'));
  }

  const requestedWorkspace = defaultWorkspaceValue as typeof supportedPreferenceWorkspaces[number];
  const currentWorkspace = currentUser.preferences?.defaultWorkspace ?? currentUser.defaultWorkspace;
  const fallbackWorkspace = currentWorkspace && isPrimaryWorkspaceSurface(currentWorkspace)
    ? currentWorkspace
    : getDefaultWorkspaceForRole(currentUser.role);

  if (defaultWorkspaceValue && !supportedPreferenceWorkspaces.includes(requestedWorkspace)) {
    redirect('/preferences?error=' + encodeURIComponent('Choose a supported landing workspace.'));
  }

  const defaultWorkspace = defaultWorkspaceValue ? requestedWorkspace : fallbackWorkspace;
  const nextUpdatedAt = new Date().toISOString();

  const nextUser = {
    ...currentUser,
    defaultWorkspace,
    preferences: {
      ...currentUser.preferences,
      locale,
      theme: theme as (typeof supportedThemes)[number],
      defaultWorkspace,
    },
    updatedAt: nextUpdatedAt,
  };

  await persistence.write(({ users }) => {
    users.upsert(nextUser);
  });

  const cookieStore = await cookies();
  cookieStore.set(localeCookieName, locale, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  cookieStore.set(themeCookieName, theme, { path: '/', maxAge: 31536000, sameSite: 'lax' });

  revalidateAllWorkspaces();
  redirect('/preferences?saved=preferences');
}

export async function loginAction(formData: FormData) {
  const data = await readAppData();
  const requestedIdentifier = String(formData.get('loginIdentifier') ?? '').trim().toLowerCase();
  const password = String(formData.get('password') ?? '');
  const redirectTo = String(formData.get('redirectTo') ?? '/');
  const user = data.users.find((entry) => entry.active && entry.loginIdentifier.trim().toLowerCase() === requestedIdentifier);

  if (!user) {
    redirect(`/login?error=${encodeURIComponent('Sign-in details are not valid.')}`);
  }

  if (!verifyPassword(password, user.passwordHash)) {
    redirect(`/login?error=${encodeURIComponent('Sign-in details are not valid.')}`);
  }

  const now = new Date().toISOString();
  await persistence.write(({ instance }) => {
    instance.setSessionUser(user.id, now);
  });

  const cookieStore = await cookies();
  cookieStore.set(sessionUserCookieName, user.id, { path: '/', maxAge: sessionMaxAgeSeconds, sameSite: 'lax' });
  if (user.preferences?.locale) {
    cookieStore.set(localeCookieName, user.preferences.locale, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  }
  if (user.preferences?.theme) {
    cookieStore.set(themeCookieName, user.preferences.theme, { path: '/', maxAge: 31536000, sameSite: 'lax' });
  }

  const gatewayState = await detectInstanceGatewayState(data);
  if (shouldRouteToEntryGateway(gatewayState, true)) {
    revalidateAllWorkspaces();
    redirect('/entry');
  }

  const canManageOnboarding = user.roles?.includes('owner_admin') || user.roles?.includes('shift_lead') || user.role === 'owner_admin' || user.role === 'shift_lead';

  if (gatewayState.onboardingIncomplete && canManageOnboarding) {
    revalidateAllWorkspaces();
    redirect('/admin/onboarding/intro');
  }

  if (!gatewayState.demoModeActive && canManageOnboarding && (redirectTo === '/' || redirectTo === '/admin/setup/onboarding')) {
    const progress = getOperationalOnboardingProgress(data);
    if (!progress.minimumReady || progress.incomplete.length > 0) {
      revalidateAllWorkspaces();
      redirect(getOperationalOnboardingRoute(data));
    }
  }

  revalidateAllWorkspaces();
  redirect(redirectTo.startsWith('/') ? redirectTo : '/');
}

export async function logoutAction() {
  await persistence.write(({ instance }) => {
    instance.setSessionUser(undefined);
  });

  const cookieStore = await cookies();
  cookieStore.set(sessionUserCookieName, loggedOutSessionValue, { path: '/', maxAge: sessionMaxAgeSeconds, sameSite: 'lax' });
  revalidateAllWorkspaces();
  redirect('/login');
}
