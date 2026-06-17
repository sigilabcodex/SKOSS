import { redirect } from 'next/navigation';
import { TimezoneSelect } from '@/components/setup/timezone-select';
import { saveBootstrapStepAction } from '@/lib/server/actions';
import { readAppData } from '@/lib/server/persistence';
import { detectInstanceGatewayState } from '@/lib/server/instance-entry';

const totalSteps = 3;
const requiredSteps = new Set([1, 2, 3]);

function bootstrapStep(step: number) {
  return Math.max(1, Math.min(totalSteps, step));
}

export default async function BootstrapPage({
  searchParams,
}: {
  searchParams?: Promise<{ step?: string; error?: string; saved?: string }>;
}) {
  const [data, params] = await Promise.all([readAppData(), searchParams]);
  const state = await detectInstanceGatewayState(data);

  if (!state.canRunBootstrap) {
    redirect('/entry?error=' + encodeURIComponent('Setup is locked for initialized instances.'));
  }

  const step = bootstrapStep(Number(params?.step ?? 1));
  const progress = Math.round((step / totalSteps) * 100);
  const adminUser = data.users.find((user) => user.role === 'owner_admin' || user.roles?.includes('owner_admin'));
  const initialBusinessName = data.instance.demoModeActive || data.workspace.name.toLowerCase().includes('demo') ? '' : data.workspace.name;
  const isRequiredStep = requiredSteps.has(step);

  return (
    <div className="page-stack bootstrap-flow">
      <section className="hero-card">
        <div className="hero-header">
          <div>
            <p className="eyebrow">Required activation</p>
            <h1>Create a clean SKOSS instance</h1>
            <p className="lede">
              Activation creates the owner account, business identity, language, data mode, and operating profile. Team, customers, products, recipes, delivery, shifts, and first orders continue after sign-in.
            </p>
          </div>
          <span className="summary-pill">Step {step} of {totalSteps}</span>
        </div>
        <div className="bootstrap-progress-track">
          <span className="bootstrap-progress-value" style={{ width: progress + '%' }} aria-hidden="true" />
        </div>
        <p className="helper-text no-margin">
          Demo and restore are separate paths from the entry gateway. This flow launches a real instance without fictional operational records.
        </p>
      </section>

      {params?.saved === 'progress' ? <p className="inline-success">Saved.</p> : null}
      {params?.error ? <p className="inline-warning">{params.error}</p> : null}

      <form action={saveBootstrapStepAction} className="panel page-stack">
        <input type="hidden" name="step" value={step} />

        {step === 1 ? (
          <section className="page-stack">
            <h2>Owner/admin account</h2>
            <p className="helper-text">This is the first active user kept when the clean instance is launched.</p>
            <div className="grid-two">
              <label>
                <span className="field-heading">Full name <span className="setup-required-mark" aria-hidden="true">*</span></span>
                <input name="adminDisplayName" defaultValue={adminUser?.displayName ?? ''} placeholder="Alex Rivera" required />
              </label>
              <label>
                <span className="field-heading">Username <span className="setup-required-mark" aria-hidden="true">*</span></span>
                <input name="adminUsername" defaultValue={adminUser?.loginIdentifier ?? ''} placeholder="alex" required />
                <span className="helper-text">Use 3-40 characters with letters, numbers, dot, dash, or underscore.</span>
              </label>
            </div>
            <div className="grid-two">
              <label>
                <span className="field-heading">Email (optional)</span>
                <input name="adminEmail" type="email" defaultValue={adminUser?.email ?? ''} placeholder="owner@kitchen.local" />
              </label>
              <label>
                <span className="field-heading">Phone (optional)</span>
                <input name="adminPhone" defaultValue={adminUser?.phone ?? ''} placeholder="+1 555 0100" />
              </label>
            </div>
            <label>
              <span className="field-heading">Password <span className="setup-required-mark" aria-hidden="true">*</span></span>
              <input name="adminPassword" type="password" autoComplete="new-password" required />
            </label>
          </section>
        ) : null}

        {step === 2 ? (
          <section className="page-stack">
            <h2>Business identity and data mode</h2>
            <div className="grid-two">
              <label>
                <span className="field-heading">Business name <span className="setup-required-mark" aria-hidden="true">*</span></span>
                <input name="businessName" defaultValue={initialBusinessName} placeholder="Your kitchen or bakery" required />
              </label>
              <TimezoneSelect defaultValue={data.workspace.timezone || 'UTC'} />
            </div>
            <div className="grid-two">
              <label>
                <span className="field-heading">Language</span>
                <select name="locale" defaultValue={data.preferences.locale}>
                  <option value="en">English</option>
                  <option value="es">Español</option>
                  <option value="pt">Português</option>
                </select>
              </label>
              <label>
                <span className="field-heading">Appearance</span>
                <select name="theme" defaultValue={data.preferences.theme}>
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="system">System</option>
                </select>
              </label>
            </div>
            <fieldset className="subpanel page-stack">
              <legend className="field-heading">Instance/data mode</legend>
              <label className="checkbox-row">
                <input type="radio" name="dataMode" value="real_clean" defaultChecked />
                <span>
                  <strong>Clean real instance</strong>
                  <span className="helper-text">Launch with no demo customers, products, orders, recurring templates, WIP, activities, destinations, suppliers, or demo team members.</span>
                </span>
              </label>
              <p className="helper-text no-margin">Use the entry gateway instead for demo mode or restore from backup.</p>
            </fieldset>
            <fieldset className="subpanel page-stack">
              <legend className="field-heading">Business preset or operational profile</legend>
              <div className="grid-two">
                <label className="checkbox-row"><input type="radio" name="operatingMode" value="pickup" defaultChecked={data.preferences.operatingMode === 'pickup'} /><span><strong>Pickup</strong><span className="helper-text">Most orders are picked up at your location.</span></span></label>
                <label className="checkbox-row"><input type="radio" name="operatingMode" value="delivery" defaultChecked={data.preferences.operatingMode === 'delivery'} /><span><strong>Delivery</strong><span className="helper-text">Most orders go out for delivery.</span></span></label>
                <label className="checkbox-row"><input type="radio" name="operatingMode" value="mixed" defaultChecked={data.preferences.operatingMode === 'mixed'} /><span><strong>Mixed</strong><span className="helper-text">You handle both pickup and delivery.</span></span></label>
              </div>
              <label>
                <span className="field-heading">Preset</span>
                <select name="preset" defaultValue={data.preferences.preset}>
                  <option value="bakery">Bakery - dough and bake oriented</option>
                  <option value="cafe">Cafe - service and prep oriented</option>
                  <option value="restaurant">Restaurant - shift and order paced</option>
                  <option value="dark_kitchen">Dark kitchen - delivery-first flow</option>
                  <option value="food_stall">Food stall - fast daily rhythm</option>
                  <option value="generic">Generic - flexible baseline</option>
                  <option value="other">Other - start simple</option>
                </select>
              </label>
            </fieldset>
          </section>
        ) : null}

        {step === 3 ? (
          <section className="page-stack">
            <h2>Confirm activation</h2>
            <ul className="stack-list compact-list">
              <li><strong>Owner/admin:</strong> {data.instance.onboardingProgress.adminAccount ? 'ready' : 'missing'}</li>
              <li><strong>Business basics:</strong> {data.instance.onboardingProgress.workspaceBasics ? 'ready' : 'missing'}</li>
              <li><strong>Data mode:</strong> clean real instance</li>
              <li><strong>Next:</strong> sign in and continue the operational onboarding checklist.</li>
            </ul>
            <p className="helper-text">
              Launch will clear demo operational records and keep only the owner/admin account plus structural instance settings.
            </p>
          </section>
        ) : null}

        <div className="onboarding-actions">
          {step > 1 ? <button type="submit" name="intent" value="back" className="button-secondary">Back</button> : null}
          {step < totalSteps ? (
            <button type="submit" name="intent" value="next" className="button-primary">Next</button>
          ) : <button type="submit" name="intent" value="launch" className="button-primary" disabled={!isRequiredStep}>Create instance</button>}
        </div>
      </form>
    </div>
  );
}
