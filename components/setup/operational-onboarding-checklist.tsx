import Link from 'next/link';
import type { OperationalOnboardingSectionKey, OperationalOnboardingSections, OnboardingSectionStatus } from '@/lib/domain/types';
import { updateOperationalOnboardingSectionAction } from '@/lib/server/actions';

type SectionConfig = {
  key: OperationalOnboardingSectionKey;
  title: string;
  description: string;
  configureHref: string;
  importPlaceholder?: string;
  minimum?: boolean;
};

const sectionConfigs: SectionConfig[] = [
  {
    key: 'business',
    title: 'Business profile',
    description: 'Business identity, contact details, hours, and fulfillment notes.',
    configureHref: '/admin/setup/business',
    minimum: true,
  },
  {
    key: 'team',
    title: 'Team and roles',
    description: 'People who sign in, practical roles, active state, and default workspaces.',
    configureHref: '/admin/setup/users',
    importPlaceholder: 'Team CSV later',
  },
  {
    key: 'shifts',
    title: 'Shifts',
    description: 'Working rhythm, handoff expectations, and shift ownership.',
    configureHref: '/admin/setup/business',
  },
  {
    key: 'customers',
    title: 'Customers',
    description: 'Repeat customers, contact details, delivery notes, and preferences.',
    configureHref: '/admin/setup/customers',
    importPlaceholder: 'Customer CSV later',
    minimum: true,
  },
  {
    key: 'products',
    title: 'Products',
    description: 'Sellable product names, units, categories, variants, and active state.',
    configureHref: '/admin/setup/products',
    importPlaceholder: 'Product CSV later',
    minimum: true,
  },
  {
    key: 'recipes',
    title: 'Recipes',
    description: 'Recipe/component relationships and production notes when the catalog is ready.',
    configureHref: '/admin/setup/recipes',
  },
  {
    key: 'delivery',
    title: 'Delivery and destinations',
    description: 'Pickup, counter, delivery stops, couriers, and dispatch notes.',
    configureHref: '/admin/setup/business',
  },
  {
    key: 'initialOrders',
    title: 'Initial orders',
    description: 'First real demand to prove order capture, production, and handoff.',
    configureHref: '/orders/new',
    importPlaceholder: 'Initial order CSV later',
    minimum: true,
  },
];

function getStatusLabel(status: OnboardingSectionStatus) {
  if (status === 'not_started') {
    return 'Not started';
  }
  if (status === 'in_progress') {
    return 'In progress';
  }
  if (status === 'ready') {
    return 'Ready';
  }
  return 'Skipped for now';
}

function getSectionStatus(sections: OperationalOnboardingSections | undefined, key: OperationalOnboardingSectionKey): OnboardingSectionStatus {
  return sections?.[key]?.status ?? 'not_started';
}

function StatusActionForm({ section, status, label }: { section: OperationalOnboardingSectionKey; status: OnboardingSectionStatus; label: string }) {
  return (
    <form action={updateOperationalOnboardingSectionAction}>
      <input type="hidden" name="section" value={section} />
      <input type="hidden" name="status" value={status} />
      <button type="submit" className="button-ghost compact-button">{label}</button>
    </form>
  );
}

export function OperationalOnboardingChecklist({ sections }: { sections?: OperationalOnboardingSections }) {
  const readyCount = sectionConfigs.filter((section) => getSectionStatus(sections, section.key) === 'ready').length;
  const skippedCount = sectionConfigs.filter((section) => getSectionStatus(sections, section.key) === 'skipped').length;
  const minimumReady = sectionConfigs
    .filter((section) => section.minimum)
    .every((section) => ['ready', 'skipped'].includes(getSectionStatus(sections, section.key)));

  return (
    <section className="panel page-stack" id="onboarding">
      <div className="table-header-row">
        <div>
          <h2>Operational onboarding</h2>
          <p className="helper-text">
            Configure sections as real data becomes available. Skipped means return later, not complete.
          </p>
        </div>
        <span className="summary-pill">{readyCount}/{sectionConfigs.length} ready</span>
      </div>

      <ul className="stack-list compact-list">
        {sectionConfigs.map((section) => {
          const status = getSectionStatus(sections, section.key);
          return (
            <li key={section.key} className="onboarding-checklist-item">
              <div className="onboarding-checklist-main">
                <div>
                  <strong>{section.title}</strong>
                  <span>{section.description}</span>
                </div>
                <span className={`summary-pill onboarding-status-pill is-${status}`}>{getStatusLabel(status)}</span>
              </div>
              <div className="onboarding-checklist-actions">
                <Link href={{ pathname: section.configureHref }} className="button-secondary compact-button">Configure</Link>
                {section.importPlaceholder ? (
                  <button type="button" className="button-secondary compact-button" disabled>{section.importPlaceholder}</button>
                ) : null}
                {status === 'skipped' ? (
                  <StatusActionForm section={section.key} status="in_progress" label="Return" />
                ) : (
                  <StatusActionForm section={section.key} status="skipped" label="Skip for now" />
                )}
                {status !== 'ready' ? <StatusActionForm section={section.key} status="ready" label="Mark ready" /> : null}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="subpanel page-stack">
        <div className="table-header-row">
          <div>
            <h3>Launch/readiness summary</h3>
            <p className="helper-text no-margin">
              Minimum viable launch expects business profile, customers, products, and initial orders to be ready or intentionally deferred. Recipes, shifts, and delivery can mature later.
            </p>
          </div>
          <span className="summary-pill">{minimumReady ? 'Viable' : 'Needs decisions'}</span>
        </div>
        <p className="helper-text no-margin">Skipped sections: {skippedCount}. Keep this list visible until skipped work has a real owner.</p>
      </div>
    </section>
  );
}
