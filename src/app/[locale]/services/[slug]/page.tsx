import { notFound } from 'next/navigation';
import { Locale, locales } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { getServiceDetails, serviceDetailsData } from '@/lib/data/serviceDetails';
import { ServiceDetailView } from '@/components/services/ServiceDetailView';

export function generateStaticParams() {
  const slugs = Object.keys(serviceDetailsData);
  const params: { locale: string; slug: string }[] = [];

  for (const locale of locales) {
    for (const slug of slugs) {
      params.push({ locale, slug });
    }
  }

  return params;
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale as Locale;
  const slug = resolvedParams.slug;

  const service = getServiceDetails(slug);

  if (!service) {
    notFound();
  }

  const dict = getDictionary(locale);

  return <ServiceDetailView locale={locale} dict={dict} service={service} />;
}
