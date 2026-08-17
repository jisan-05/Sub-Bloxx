import { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { Hero } from '@/components/sections/Hero';
import { TrustBar } from '@/components/sections/TrustBar';
import { ServiceCategories } from '@/components/sections/ServiceCategories';
import { NanoCeramicSection } from '@/components/sections/NanoCeramicSection';
import { BeforeAfterSection } from '@/components/sections/BeforeAfterSection';
import { PpfShowcase } from '@/components/sections/PpfShowcase';
import { HomeOfficeSection } from '@/components/sections/HomeOfficeSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ReviewsSection } from '@/components/sections/ReviewsSection';
import { WhySunBloxxSection } from '@/components/sections/WhySunBloxxSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { LocationSection } from '@/components/sections/LocationSection';
import { FinalCtaSection } from '@/components/sections/FinalCtaSection';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale as Locale;
  const dict = await getDictionary(locale);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100 selection:bg-[#FCC101]/30 selection:text-white">
      {/* 1. PREMIUM HERO */}
      <Hero locale={locale} dict={dict} />

      {/* 2. TRUST BAR */}
      <TrustBar locale={locale} dict={dict} />

      {/* 3. THREE BUSINESS CATEGORIES */}
      <ServiceCategories locale={locale} dict={dict} />

      {/* 4. FEATURED NANO CERAMIC SECTION */}
      <NanoCeramicSection locale={locale} dict={dict} />

      {/* 5. BEFORE / AFTER */}
      <BeforeAfterSection locale={locale} dict={dict} />

      {/* 6. PPF SHOWCASE */}
      <PpfShowcase locale={locale} dict={dict} />

      {/* 7. HOME + OFFICE */}
      <HomeOfficeSection locale={locale} dict={dict} />

      {/* 8. PROJECTS */}
      <ProjectsSection locale={locale} dict={dict} />

      {/* 9. REVIEWS */}
      <ReviewsSection locale={locale} dict={dict} />

      {/* 10. WHY SUN BLOXX */}
      <WhySunBloxxSection locale={locale} dict={dict} />

      {/* 11. PROCESS */}
      <ProcessSection locale={locale} dict={dict} />

      {/* 12. LOCATION */}
      <LocationSection locale={locale} dict={dict} />

      {/* 13. FINAL CTA */}
      <FinalCtaSection locale={locale} dict={dict} />
    </div>
  );
}
