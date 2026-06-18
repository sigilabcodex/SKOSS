import { OperationalOnboardingPage } from '../onboarding-page';

export default async function AdminOnboardingChapterPage({
  params,
}: {
  params: Promise<{ chapter: string }>;
}) {
  const { chapter } = await params;

  if (chapter === 'intro') {
    return <OperationalOnboardingPage mode="intro" />;
  }

  if (chapter === 'summary') {
    return <OperationalOnboardingPage mode="summary" />;
  }

  return <OperationalOnboardingPage mode="chapter" chapterSlug={chapter} />;
}
