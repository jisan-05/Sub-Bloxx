'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { BeforeAfterSlider } from '@/components/ui/BeforeAfterSlider';

interface BeforeAfterViewProps {
  locale: Locale;
  dict: Dictionary;
}

export const BeforeAfterView: React.FC<BeforeAfterViewProps> = ({ locale, dict }) => {
  const isAr = locale === 'ar';

  const comparisons = [
    {
      id: 'car-tint',
      badgeEn: '01 / Automotive Tint',
      badgeAr: '01 / تظليل السيارات',
      titleEn: 'Nano Ceramic Car Window Tinting',
      titleAr: 'تظليل نانو سيراميك للسيارات',
      subtitleEn: 'High-rejection nano ceramic film eliminates cabin greenhouse effect and protects privacy while preserving optical visibility.',
      subtitleAr: 'تظليل نانو سيراميك عالي الأداء يعزل حرارة المقصورة ويمنح الخصوصية الكاملة مع الحفاظ على وضوح الرؤية.',
      beforeImage: '/images/sun-bloxx-riyadh-car-tint-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-car-tint-after.webp',
      beforeLabelEn: 'Untreated Glass',
      beforeLabelAr: 'بدون تظليل',
      afterLabelEn: 'Nano Ceramic Tint',
      afterLabelAr: 'مع تظليل نانو سيراميك',
      specsEn: ['Thermal Defense', 'Zero Glare', 'Optical Clarity'],
      specsAr: ['عزل حراري', 'بدون وهج', 'وضوح بصري ممتاز'],
      serviceSlug: 'nano-ceramic-tint'
    },
    {
      id: 'ppf',
      badgeEn: '02 / Surface Protection',
      badgeAr: '02 / حماية الطلاء',
      titleEn: 'Paint Protection Film (PPF)',
      titleAr: 'فيلم حماية الطلاء (PPF)',
      subtitleEn: 'High-grade protective film shields vehicle exterior paint and maintains a clean, showroom gloss finish.',
      subtitleAr: 'فيلم حماية عالي الجودة يحمي طلاء السيارة الخارجي ويحافظ على لمعان ومظهر الوكالة الأنيق.',
      beforeImage: '/images/sun-bloxx-riyadh-ppf-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-ppf-after.webp',
      beforeLabelEn: 'Unprotected Paintwork',
      beforeLabelAr: 'طلاء بدون حماية',
      afterLabelEn: 'PPF Protective Shield',
      afterLabelAr: 'طلاء محمي بفيلم PPF',
      specsEn: ['Paint Shield', 'Showroom Gloss', 'Precision Fitting'],
      specsAr: ['حماية للطلاء', 'لمعان فائق', 'قص وتركيب متقن'],
      serviceSlug: 'ppf'
    },
    {
      id: 'home',
      badgeEn: '03 / Architectural Solar Film',
      badgeAr: '03 / عازل منازل وفلل',
      titleEn: 'Home & Villa Window Solar Film',
      titleAr: 'عوازل نوافذ المنازل والفلل',
      subtitleEn: 'Architectural solar film significantly lowers indoor heat load and harsh light glare across large living room glass panels.',
      subtitleAr: 'عازل حراري معماري يخفض حرارة الصالات والواجهات الزجاجية الكبيرة ويمنع وهج الشمس القوي.',
      beforeImage: '/images/sun-bloxx-riyadh-home-film-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-home-film-after.webp',
      beforeLabelEn: 'Untreated Home Glass',
      beforeLabelAr: 'زجاج شفاف (حرارة عالية)',
      afterLabelEn: 'Solar Window Film',
      afterLabelAr: 'مع عازل حراري سكتي',
      specsEn: ['Heat Reduction', 'UV Block', 'Comfort Living'],
      specsAr: ['خفض الحرارة', 'حماية UV', 'راحة منزلية'],
      serviceSlug: 'home-window-film'
    }
  ];

  const [activeTab, setActiveTab] = useState(comparisons[0].id);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {isAr ? 'مقارنات تفاعلية' : 'Real Work. Real Results.'}
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isAr ? 'نتائج واقعية وأعمال حقيقية.' : 'Real Work. Real Results.'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              {isAr
                ? 'حرّك المؤشر لمقارنة مظهر الأسطح والزجاج قبل وبعد تركيب أفلام صن بلوكس المتطورة بالرياض.'
                : 'Drag the slider to compare untreated surfaces with Sun Bloxx precision installations across automotive tinting, PPF, and residential solar films.'}
            </p>
          </div>
        </Container>
      </section>

      {/* Comparison Selector Quick Jump Bar */}
      <section className="py-8 bg-neutral-900/60 border-b border-neutral-800 sticky top-16 z-30 backdrop-blur-md">
        <Container>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {comparisons.map((c) => {
              const isActive = c.id === activeTab;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setActiveTab(c.id);
                    const el = document.getElementById(`comparison-${c.id}`);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                  className={`px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? 'bg-[#FCC101] text-neutral-950 border-[#FCC101] shadow-lg shadow-[#FCC101]/20'
                      : 'bg-neutral-950 text-neutral-300 border-neutral-800 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  {isAr ? c.titleAr : c.titleEn}
                </button>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3 Detailed Interactive Comparison Sections */}
      <section className="py-20 bg-neutral-950 flex flex-col gap-24">
        {comparisons.map((comp) => (
          <div key={comp.id} id={`comparison-${comp.id}`} className="scroll-mt-36">
            <Container>
              <div className="bg-neutral-900 border border-neutral-800 p-6 sm:p-10 shadow-2xl">
                {/* Header info */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6 border-b border-neutral-800 pb-6">
                  <div>
                    <span className="text-xs font-mono font-bold text-[#FCC101] uppercase tracking-widest block mb-2">
                      {isAr ? comp.badgeAr : comp.badgeEn}
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                      {isAr ? comp.titleAr : comp.titleEn}
                    </h2>
                  </div>
                  <Link
                    href={`/${locale}/services/${comp.serviceSlug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FCC101] hover:underline"
                  >
                    <span>{isAr ? 'عرض تفاصيل الخدمة' : 'Explore Service'}</span>
                    <span>→</span>
                  </Link>
                </div>

                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-normal mb-8 max-w-3xl">
                  {isAr ? comp.subtitleAr : comp.subtitleEn}
                </p>

                {/* Slider */}
                <div className="max-w-5xl mx-auto border border-neutral-800 bg-neutral-950 p-2 sm:p-4 mb-6 shadow-xl">
                  <BeforeAfterSlider
                    beforeImage={comp.beforeImage}
                    afterImage={comp.afterImage}
                    beforeLabel={isAr ? comp.beforeLabelAr : comp.beforeLabelEn}
                    afterLabel={isAr ? comp.afterLabelAr : comp.afterLabelEn}
                  />
                </div>

                {/* Micro specs */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-neutral-800 text-xs text-neutral-400">
                  <span className="font-semibold text-neutral-300">
                    {isAr ? 'نتائج موثقة من استوديو صن بلوكس' : 'Verified Sun Bloxx Studio Installation'}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {(isAr ? comp.specsAr : comp.specsEn).map((s, idx) => (
                      <span
                        key={idx}
                        className="bg-neutral-950 px-3 py-1 text-[11px] font-semibold text-neutral-300 border border-neutral-800"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Container>
          </div>
        ))}
      </section>

      {/* Strong Final CTA Section */}
      <section className="py-20 bg-neutral-900/80 border-t border-neutral-800">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6">
            {isAr ? 'شاهدت الفرق؟ احصل على عرض سعر اليوم' : 'Seen the Difference? Get a Free Quote Today'}
          </h2>
          <p className="text-base text-neutral-300 mb-8 font-normal">
            {isAr
              ? 'تواصل معنا للحصول على استشارة مجانية وعرض سعر مخصص لسيارتك أو مبناك في الرياض.'
              : 'Contact our specialists for a free custom quote, expert advice, or immediate studio booking in Riyadh.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={`/${locale}/contact`}>{dict.nav.getQuote}</Button>
            <a
              href="https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20saw%20your%20before%20and%20after%20results%20and%20would%20like%20a%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-green-500 transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+966581098541"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#FCC101] border border-neutral-800 hover:border-[#FCC101] transition-colors"
            >
              Call +966 58 109 8541
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
};
