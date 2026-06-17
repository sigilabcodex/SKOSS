import type { AppData, OperationalOnboardingSections, User } from '@/lib/domain/types';
import { defaultLocale, defaultPreset } from '@/lib/i18n/config';

export function buildDefaultOperationalOnboarding(): OperationalOnboardingSections {
  return {
    business: { status: 'not_started' },
    team: { status: 'not_started' },
    customers: { status: 'not_started' },
    products: { status: 'not_started' },
    recipes: { status: 'not_started' },
    delivery: { status: 'not_started' },
    shifts: { status: 'not_started' },
    initialOrders: { status: 'not_started' },
  };
}

export function deriveTeamOnboardingStatus(users: User[], existing?: OperationalOnboardingSections['team']) {
  const activeUsers = users.filter((user) => user.active);
  if (activeUsers.length > 1) {
    return 'ready' as const;
  }

  if (users.length > 1 || existing?.status === 'in_progress') {
    return 'in_progress' as const;
  }

  if (existing?.status === 'skipped') {
    return 'skipped' as const;
  }

  return 'not_started' as const;
}

export function withDerivedTeamOnboarding(instance: AppData['instance'], users: User[], now = new Date().toISOString()): AppData['instance'] {
  const operationalOnboarding = {
    ...buildDefaultOperationalOnboarding(),
    ...(instance.operationalOnboarding ?? {}),
  };
  const nextStatus = deriveTeamOnboardingStatus(users, operationalOnboarding.team);

  return {
    ...instance,
    onboardingProgress: {
      ...instance.onboardingProgress,
      users: users.some((user) => user.active),
      roles: users.some((user) => user.active && user.roles.length > 0),
    },
    operationalOnboarding: {
      ...operationalOnboarding,
      team: {
        status: nextStatus,
        updatedAt: nextStatus !== operationalOnboarding.team.status ? now : operationalOnboarding.team.updatedAt,
      },
    },
  };
}

export function buildUninitializedLocalInstance(seed: AppData): AppData {
  return {
    ...seed,
    workspace: {
      ...seed.workspace,
      id: seed.workspace.id || 'ws-local',
      name: 'SKOSS',
      slug: 'skoss-local',
    },
    preferences: {
      locale: seed.preferences?.locale ?? defaultLocale,
      preset: seed.preferences?.preset ?? defaultPreset,
      operatingMode: seed.preferences?.operatingMode ?? 'mixed',
      theme: seed.preferences?.theme ?? 'system',
      onboardingCompleted: false,
    },
    instance: {
      ...seed.instance,
      initialized: false,
      onboardingStatus: 'not_started',
      demoModeActive: false,
      backupHintAvailable: false,
      lastRestoreAt: undefined,
      onboardingProgress: {
        adminAccount: false,
        workspaceBasics: false,
        timezone: false,
        users: false,
        roles: false,
        shifts: false,
        optionalImports: false,
      },
      operationalOnboarding: buildDefaultOperationalOnboarding(),
      operatorOnboardingByUserId: {},
    },
    session: {
      currentUserId: undefined,
      lastLoginAt: undefined,
    },
    users: [],
    customers: [],
    destinations: [],
    products: [],
    suppliers: [],
    rawMaterials: [],
    supplierPriceEntries: [],
    recipes: [],
    recurringTemplates: [],
    orders: [],
    wipEntries: [],
    shiftLogs: [],
    activities: [],
  };
}
