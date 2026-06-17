import assert from 'node:assert/strict';
import type { AppData, User } from '@/lib/domain/types';
import { buildUserRecord, normalizeUserForm } from '@/lib/server/demo-data';
import { hashPassword, verifyPassword } from '@/lib/server/passwords';
import {
  buildDefaultOperationalOnboarding,
  buildUninitializedLocalInstance,
  deriveTeamOnboardingStatus,
  withDerivedTeamOnboarding,
} from '@/lib/server/instance-state';

const now = '2026-06-17T00:00:00.000Z';

function user(overrides: Partial<User> = {}): User {
  return {
    id: overrides.id ?? 'user-owner',
    displayName: overrides.displayName ?? 'Owner',
    loginIdentifier: overrides.loginIdentifier ?? 'owner',
    username: overrides.username ?? overrides.loginIdentifier ?? 'owner',
    passwordHash: overrides.passwordHash ?? hashPassword('owner-pass'),
    passwordUpdatedAt: overrides.passwordUpdatedAt ?? now,
    mustChangePassword: overrides.mustChangePassword ?? false,
    role: overrides.role ?? 'owner_admin',
    roles: overrides.roles ?? ['owner_admin'],
    workspaceId: overrides.workspaceId ?? 'ws-test',
    defaultWorkspace: overrides.defaultWorkspace ?? 'admin',
    active: overrides.active ?? true,
    preferences: overrides.preferences ?? { defaultWorkspace: overrides.defaultWorkspace ?? 'admin' },
    createdAt: overrides.createdAt ?? now,
    updatedAt: overrides.updatedAt ?? now,
    email: overrides.email,
    phone: overrides.phone,
  };
}

function appData(users: User[]): AppData {
  return {
    workspace: { id: 'ws-test', name: 'Test Kitchen', slug: 'test-kitchen', timezone: 'UTC', defaultProductionCutoffHour: 4 },
    preferences: { locale: 'en', preset: 'bakery', operatingMode: 'mixed', theme: 'system', onboardingCompleted: true },
    instance: {
      initialized: true,
      onboardingStatus: 'completed',
      demoModeActive: false,
      environmentType: 'dev',
      backupHintAvailable: false,
      onboardingProgress: { adminAccount: true, workspaceBasics: true, timezone: true, users: true, roles: true, shifts: false, optionalImports: false },
      operationalOnboarding: buildDefaultOperationalOnboarding(),
      operatorOnboardingByUserId: {},
    },
    session: { currentUserId: users[0]?.id, lastLoginAt: now },
    users,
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

const owner = user();
const editWithoutPassword = new FormData();
editWithoutPassword.set('displayName', 'Owner Edited');
editWithoutPassword.set('loginIdentifier', 'owner');
editWithoutPassword.set('defaultWorkspace', 'admin');
editWithoutPassword.set('active', 'on');
editWithoutPassword.append('roles', 'owner_admin');
const editedValues = normalizeUserForm(editWithoutPassword);
const editedOwner = buildUserRecord(editedValues, appData([owner]), owner);
assert.equal(editedOwner.passwordHash, owner.passwordHash);
assert.equal(verifyPassword('owner-pass', editedOwner.passwordHash), true);
assert.equal(editedOwner.roles.includes('owner_admin'), true);

const oneOwnerState = withDerivedTeamOnboarding(appData([owner]).instance, [owner], now);
assert.equal(oneOwnerState.initialized, true);
assert.equal(oneOwnerState.operationalOnboarding?.team.status, 'not_started');
assert.equal(oneOwnerState.onboardingProgress.users, true);

const secondUser = user({ id: 'user-sales', displayName: 'Sales', loginIdentifier: 'sales', role: 'sales', roles: ['sales'], defaultWorkspace: 'orders' });
const teamState = withDerivedTeamOnboarding(appData([owner, secondUser]).instance, [owner, secondUser], now);
assert.equal(deriveTeamOnboardingStatus([owner, secondUser]), 'ready');
assert.equal(teamState.initialized, true);
assert.equal(teamState.operationalOnboarding?.team.status, 'ready');

const seed = appData([owner, secondUser]);
seed.instance.demoModeActive = true;
seed.customers = [{ id: 'customer-demo', displayName: 'Demo Customer', active: true, createdAt: now, updatedAt: now }];
const reset = buildUninitializedLocalInstance(seed);
assert.equal(reset.instance.initialized, false);
assert.equal(reset.instance.demoModeActive, false);
assert.equal(reset.users.length, 0);
assert.equal(reset.customers.length, 0);
assert.equal(reset.session.currentUserId, undefined);
