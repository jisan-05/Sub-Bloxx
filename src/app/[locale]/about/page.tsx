import { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { AboutView } from '@/components/company/AboutView';

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale as Locale;
  const dict = getDictionary(locale);

  return <AboutView locale={locale} dict={dict} />;
}
