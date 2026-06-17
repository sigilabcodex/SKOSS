import { AdminSetupPage, type SetupSearchParams } from './setup-page';

export default async function SetupPage({
  searchParams,
}: {
  searchParams?: Promise<SetupSearchParams>;
}) {
  return <AdminSetupPage searchParams={searchParams} />;
}
