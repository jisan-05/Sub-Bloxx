'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { ServiceDetail } from '@/types';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';
import { projectsData } from '@/lib/data/projects';
import { reviewsData } from '@/lib/data/reviews';

interface ServiceDetailViewProps {
  locale: Locale;
  dict: Dictionary;
  service: ServiceDetail;
}

export const ServiceDetailView: React.FC<ServiceDetailViewProps> = ({
  locale,
  dict,
  service,
}) => {
  const isAr = locale === 'ar';
  const whatsappUrl = `https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20am%20interested%20in%20${encodeURIComponent(
    service.titleEn
  )}.%20Please%20provide%20a%20quote.`;

  // Filter projects matching this service category
  const relatedProjects = projectsData.filter(
    (p) =>
      p.filterCategory === service.relatedFilterCategory ||
      p.serviceSlug === service.slug
  );

  // Take 3 relevant reviews
  const relevantReviews = reviewsData.slice(0, 3);

  // FAQ open state
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100 selection:bg-[#FCC101]/30 selection:text-white">
      {/* 1. HERO SECTION (Custom visual framing per service) */}
      <section className="relative min-h-[75vh] lg:min-h-[82vh] flex items-end pb-16 lg:pb-24 overflow-hidden bg-neutral-950 pt-36">
        <div className="absolute inset-0 z-0 select-none">
          <Image
            src={service.heroImage}
            alt={isAr ? service.titleAr : service.titleEn}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
          {/* Scrim gradients */}
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-neutral-950/30 rtl:from-neutral-950/30 rtl:to-neutral-950" />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent" />
        </div>

        {/* Gold top accent line */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FCC101] z-10" />

        <Container className="relative z-10 w-full">
          <div className="max-w-3xl flex flex-col items-start">
            {/* Category badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-neutral-900/90 border border-neutral-800 backdrop-blur-md mb-6">
              <span className="w-2 h-2 rounded-full bg-[#FCC101] animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#FCC101]">
                {isAr ? service.badgeAr : service.badgeEn}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.05] mb-6">
              {isAr ? service.titleAr : service.titleEn}
            </h1>

            <div className="w-12 h-[2px] bg-[#FCC101] mb-6" />

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-neutral-300 leading-relaxed font-normal max-w-2xl mb-8">
              {isAr ? service.subtitleAr : service.subtitleEn}
            </p>

            {/* Highlights pill tags */}
            <div className="flex flex-wrap gap-2.5 mb-10">
              {(isAr ? service.highlightsAr : service.highlightsEn).map((hl, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-neutral-200 bg-neutral-900/80 border border-neutral-800"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FCC101]" />
                  {hl}
                </span>
              ))}
            </div>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <Button href={`/${locale}/contact`} size="lg">
                {dict.nav.getQuote}
              </Button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-white transition-colors"
              >
                <svg className="w-4 h-4 fill-[#25D366]" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                {dict.hero.ctaSecondary}
              </a>
              <a
                href="tel:+966581098541"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 text-sm font-bold uppercase tracking-wider text-[#FCC101] border border-neutral-800 hover:border-[#FCC101] transition-colors"
              >
                +966 58 109 8541
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. INTRODUCTION & POSITIONING */}
      <section className="py-20 bg-neutral-900/60 border-b border-neutral-800/80">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#FCC101]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                  {isAr ? 'الخدمة والاحترافية' : 'Service Overview'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-6">
                {isAr ? service.introTitleAr : service.introTitleEn}
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-6 font-normal">
                {isAr ? service.introDescAr : service.introDescEn}
              </p>
              {service.warrantyNoteEn && (
                <div className="p-4 bg-neutral-950 border-l-2 border-[#FCC101] rtl:border-l-0 rtl:border-r-2 text-xs text-neutral-400 leading-relaxed font-mono">
                  {isAr ? service.warrantyNoteAr : service.warrantyNoteEn}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 relative aspect-[4/3] w-full border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl">
              <Image
                src={service.showcaseImages[0]?.src || service.heroImage}
                alt={isAr ? service.titleAr : service.titleEn}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 text-xs font-bold text-neutral-200 bg-neutral-950/90 px-3 py-1.5 border border-neutral-800">
                SUN BLOXX — Riyadh Studio
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. MAIN BENEFITS GRID */}
      <section className="py-24 bg-neutral-950 border-b border-neutral-800/80">
        <Container>
          <div className="mb-16 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#FCC101]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                {isAr ? 'المميزات والفوائد' : 'Core Benefits'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {isAr ? 'لماذا تختار هذه الخدمة من صن بلوكس' : 'Why Choose This Service'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.benefits.map((b, idx) => (
              <div
                key={idx}
                className="p-8 bg-neutral-900/60 border border-neutral-800/90 hover:border-[#FCC101]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-8 h-8 rounded-none bg-neutral-950 border border-neutral-800 flex items-center justify-center font-mono font-bold text-xs text-[#FCC101] mb-6">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    {isAr ? b.titleAr : b.titleEn}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed font-normal">
                    {isAr ? b.descAr : b.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 4. VISUAL SHOWCASE */}
      {service.showcaseImages.length > 0 && (
        <section className="py-24 bg-neutral-900/40 border-b border-neutral-800/80">
          <Container>
            <div className="mb-14">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#FCC101]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                  {isAr ? 'معرض الصور' : 'Visual Gallery'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {isAr ? 'صور من الواقع واستوديو العمل' : 'Real Installation Photography'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {service.showcaseImages.map((img, idx) => (
                <div
                  key={idx}
                  className="flex flex-col bg-neutral-950 border border-neutral-800 overflow-hidden shadow-xl"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
                    <Image
                      src={img.src}
                      alt={isAr ? img.captionAr : img.captionEn}
                      fill
                      className="object-cover hover:scale-103 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="p-4 border-t border-neutral-800 text-xs font-semibold text-neutral-300">
                    {isAr ? img.captionAr : img.captionEn}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 5. BEFORE / AFTER SLIDER (If available for this service) */}
      {service.beforeAfter && (
        <section className="py-24 bg-neutral-950 border-b border-neutral-800/80">
          <Container>
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#FCC101]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                  {isAr ? 'مقارنة التغيير' : 'Before & After'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
                {isAr ? 'شاهد النتيجة بنفسك' : 'Compare the Transformation'}
              </h2>
            </div>

            <div className="max-w-5xl mx-auto border border-neutral-800 bg-neutral-900 p-3 sm:p-5 shadow-2xl">
              <BeforeAfterSlider
                beforeImage={service.beforeAfter.beforeImage}
                afterImage={service.beforeAfter.afterImage}
                beforeLabel={isAr ? service.beforeAfter.beforeLabelAr : service.beforeAfter.beforeLabelEn}
                afterLabel={isAr ? service.beforeAfter.afterLabelAr : service.beforeAfter.afterLabelEn}
              />
            </div>
          </Container>
        </section>
      )}

      {/* 6. PROCESS STEPS */}
      <section className="py-24 bg-neutral-900/60 border-b border-neutral-800/80">
        <Container>
          <div className="mb-16 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#FCC101]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                {isAr ? 'خطوات التنفيذ' : 'Installation Process'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {isAr ? 'كيف يتم تقديم الخدمة باحترافية' : 'Our Step-by-Step Approach'}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-800/40">
            {service.processSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-neutral-950 p-8 flex flex-col justify-between gap-6 group hover:bg-neutral-900/50 transition-colors duration-300"
              >
                <div className="text-5xl font-black font-mono text-neutral-800 group-hover:text-neutral-700 transition-colors leading-none select-none">
                  {step.number}
                </div>
                <div className="w-8 h-[2px] bg-[#FCC101]/40 group-hover:bg-[#FCC101] group-hover:w-12 transition-all duration-300" />
                <div>
                  <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                    {isAr ? step.titleAr : step.titleEn}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal">
                    {isAr ? step.descAr : step.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. RELATED PROJECTS PORTFOLIO */}
      {relatedProjects.length > 0 && (
        <section className="py-24 bg-neutral-950 border-b border-neutral-800/80">
          <Container>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-6 h-[2px] bg-[#FCC101]" />
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                    {isAr ? 'مشاريع منفذة' : 'Completed Projects'}
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  {isAr ? 'نماذج من أعمالنا بالرياض' : 'Recent Work in Riyadh'}
                </h2>
              </div>
              <Link
                href={`/${locale}/projects`}
                className="text-xs font-bold uppercase tracking-wider text-[#FCC101] hover:underline"
              >
                {dict.projects.title} →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.slice(0, 3).map((proj) => (
                <div
                  key={proj.id}
                  className="group flex flex-col bg-neutral-900 border border-neutral-800 overflow-hidden shadow-lg"
                >
                  <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-950">
                    <Image
                      src={proj.image}
                      alt={isAr ? proj.titleAr : proj.titleEn}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="p-6">
                    <span className="text-[11px] font-bold text-[#FCC101] uppercase tracking-wider block mb-2">
                      {isAr ? proj.tagAr : proj.tagEn}
                    </span>
                    <h3 className="text-base font-bold text-white leading-snug">
                      {isAr ? proj.titleAr : proj.titleEn}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 8. CLIENT REVIEWS */}
      <section className="py-24 bg-neutral-900/60 border-b border-neutral-800/80">
        <Container>
          <div className="mb-14 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#FCC101]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                {isAr ? 'آراء العملاء' : 'Client Feedback'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
              {isAr ? 'ماذا يقول عملاؤنا عن خدماتنا' : 'Verified Reviews'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relevantReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-neutral-950 border border-neutral-800 p-8 flex flex-col justify-between shadow-lg"
              >
                <div>
                  <div className="flex text-[#FCC101] text-xs mb-4">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <div className="text-sm font-bold text-white mb-2">
                    &ldquo;{isAr ? rev.highlightAr : rev.highlightEn}&rdquo;
                  </div>
                  <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal mb-6">
                    {isAr ? rev.commentAr : rev.commentEn}
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-900 flex items-center justify-between text-xs text-neutral-400">
                  <span className="font-bold text-white">{rev.name}</span>
                  <span className="text-[11px] text-[#FCC101]">Verified Google Review</span>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 9. FAQ SECTION */}
      <section className="py-24 bg-neutral-950 border-b border-neutral-800/80">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-14">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-1.5 h-1.5 bg-[#FCC101]" />
                {isAr ? 'أسئلة شائعة' : 'Frequently Asked Questions'}
              </div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {isAr ? 'إجابات على أسئلتك' : 'Practical Information'}
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {service.faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="bg-neutral-900/80 border border-neutral-800 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full p-6 text-start flex items-center justify-between gap-4 text-base font-bold text-white hover:text-[#FCC101] transition-colors"
                    >
                      <span>{isAr ? faq.qAr : faq.qEn}</span>
                      <span className="text-[#FCC101] font-mono text-lg flex-shrink-0">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-0 text-sm text-neutral-400 leading-relaxed border-t border-neutral-800/60 font-normal">
                        {isAr ? faq.aAr : faq.aEn}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Container>
      </section>

      {/* 10. MANDATORY FINAL CTA SECTION */}
      <section className="relative py-28 bg-neutral-950 overflow-hidden">
        <div className="absolute inset-0 z-0 select-none">
          <Image
            src="/images/sun-bloxx-riyadh-final-cta.webp"
            alt="Sun Bloxx Studio Final CTA"
            fill
            className="object-cover brightness-50"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/90 to-neutral-950/70" />
        </div>

        <Container className="relative z-10">
          <div className="max-w-3xl flex flex-col items-start text-start">
            <div className="w-12 h-1 bg-[#FCC101] mb-6" />

            <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isAr ? 'جاهز لحماية سيارتك أو مساحتك؟' : 'Ready to Protect Your Car or Space?'}
            </h2>

            <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed font-normal max-w-2xl mb-10">
              {isAr
                ? 'تواصل مع فريقنا اليوم للحصول على عرض سعر مخصص أو حجز موعد مباشر في استوديو الرياض.'
                : 'Get in touch with our team today for a free custom quote, expert guidance, or immediate studio booking in Riyadh.'}
            </p>

            {/* Exact required CTA button texts */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href={`/${locale}/contact`}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-wider text-neutral-950 bg-[#FCC101] hover:bg-[#E5AF01] transition-colors shadow-xl"
              >
                {dict.hero.ctaPrimary}
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white bg-neutral-900/90 border border-neutral-700 hover:border-green-500 hover:text-green-400 transition-colors shadow-xl"
              >
                <svg className="w-4 h-4 fill-current text-green-500" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                <span>{dict.hero.ctaSecondary}</span>
              </a>

              <a
                href="tel:+966581098541"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#FCC101] bg-neutral-900/90 border border-neutral-700 hover:border-[#FCC101] transition-colors"
              >
                <span>Call +966 58 109 8541</span>
              </a>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800/80 text-xs text-neutral-400 font-mono">
              Riyadh Studio • Khalf Ibn Saad, Al Amal • Direct: +966 58 109 8541
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
