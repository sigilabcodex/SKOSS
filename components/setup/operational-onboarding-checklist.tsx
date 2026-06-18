import Link from 'next/link';
import type { OperationalOnboardingSectionKey, OperationalOnboardingSections, OnboardingSectionStatus } from '@/lib/domain/types';
import { updateOperationalOnboardingSectionAction } from '@/lib/server/actions';
import { operationalOnboardingChapters } from '@/lib/server/operational-onboarding';

type Translator = (key: string, values?: Record<string, string | number>) => string;

function getStatusLabel(t: Translator, status: OnboardingSectionStatus) {
  return t(`onboarding.status.${status}`);
}

function getSectionStatus(sections: OperationalOnboardingSections | undefined, key: OperationalOnboardingSectionKey): OnboardingSectionStatus {
  return sections?.[key]?.status ?? 'not_started';
}

function StatusActionForm({
  section,
  status,
  label,
}: {
  section: OperationalOnboardingSectionKey;
  status: OnboardingSectionStatus;
  label: string;
}) {
  return (
    <form action={updateOperationalOnboardingSectionAction}>
      <input type="hidden" name="section" value={section} />
      <input type="hidden" name="status" value={status} />
      <input type="hidden" name="redirectTo" value="/admin/setup/onboarding?saved=onboarding-section" />
      <button type="submit" className="button-ghost compact-button">{label}</button>
    </form>
  );
}

export function OperationalOnboardingChecklist({
  sections,
  t,
}: {
  sections?: OperationalOnboardingSections;
  t: Translator;
}) {
  const readyCount = operationalOnboardingChapters.filter((section) => getSectionStatus(sections, section.key) === 'ready').length;
  const skippedCount = operationalOnboardingChapters.filter((section) => getSectionStatus(sections, section.key) === 'skipped').length;
  const minimumReady = operationalOnboardingChapters
    .filter((section) => section.minimum)
    .every((section) => ['ready', 'skipped'].includes(getSectionStatus(sections, section.key)));

  return (
    <section className="panel page-stack" id="onboarding">
      <div className="table-header-row">
        <div>
          <h2>{t('onboarding.overview.title')}</h2>
          <p className="helper-text">{t('onboarding.overview.description')}</p>
        </div>
        <span className="summary-pill">{readyCount}/{operationalOnboardingChapters.length} {t('onboarding.summary.readyShort')}</span>
      </div>

      <div className="inline-action-row action-row-start">
        <Link href="/admin/onboarding" className="button-primary compact-button">{t('onboarding.overview.resumeWizard')}</Link>
      </div>

      <ul className="stack-list compact-list">
        {operationalOnboardingChapters.map((section) => {
          const status = getSectionStatus(sections, section.key);
          return (
            <li key={section.key} className="onboarding-checklist-item">
              <div className="onboarding-checklist-main">
                <div>
                  <strong>{t(section.titleKey)}</strong>
                  <span>{t(section.purposeKey)}</span>
                </div>
                <span className={`summary-pill onboarding-status-pill is-${status}`}>{getStatusLabel(t, status)}</span>
              </div>
              <div className="onboarding-checklist-actions">
                <Link href={`/admin/onboarding/${section.slug}`} className="button-secondary compact-button">{t('onboarding.actions.openWizardStep')}</Link>
                <Link href={{ pathname: section.setupHref }} className="button-ghost compact-button">{t('onboarding.actions.openSetup')}</Link>
                {section.skippable ? (
                  status === 'skipped' ? (
                    <StatusActionForm section={section.key} status="in_progress" label={t('onboarding.actions.return')} />
                  ) : (
                    <StatusActionForm section={section.key} status="skipped" label={t('onboarding.actions.skip')} />
                  )
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>

      <div className="subpanel page-stack">
        <div className="table-header-row">
          <div>
            <h3>{t('onboarding.summary.launchTitle')}</h3>
            <p className="helper-text no-margin">{t('onboarding.summary.launchHelp')}</p>
          </div>
          <span className="summary-pill">{minimumReady ? t('onboarding.summary.viable') : t('onboarding.summary.needsDecisions')}</span>
        </div>
        <p className="helper-text no-margin">{t('onboarding.summary.skippedCount', { count: skippedCount })}</p>
      </div>
    </section>
  );
}
