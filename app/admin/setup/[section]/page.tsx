import { AdminSetupPage, type SetupSearchParams } from '../setup-page';

export default async function SetupSectionPage({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams?: Promise<SetupSearchParams>;
}) {
  const { section } = await params;
  return <AdminSetupPage pathSection={section} searchParams={searchParams} />;
}
