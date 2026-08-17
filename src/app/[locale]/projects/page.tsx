import { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { ProjectsView } from '@/components/portfolio/ProjectsView';

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale as Locale;
  const dict = getDictionary(locale);

  return <ProjectsView locale={locale} dict={dict} />;
}
