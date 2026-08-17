'use client';

import React, { useState } from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { reviewsData } from '@/lib/data/reviews';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

interface ReviewsViewProps {
  locale: Locale;
  dict: Dictionary;
}

export const ReviewsView: React.FC<ReviewsViewProps> = ({ locale, dict }) => {
  const isAr = locale === 'ar';
  const googleMapsUrl = 'https://maps.app.goo.gl/NgvyTy5t1ub75oo3A';

  const [activeTheme, setActiveTheme] = useState<string>('all');

  const themeTabs = [
    { id: 'all', labelEn: 'All Reviews', labelAr: 'جميع التقييمات' },
    { id: 'tint', labelEn: 'Window Tint', labelAr: 'التظليل والنانو سيراميك' },
    { id: 'ppf', labelEn: 'PPF Protection', labelAr: 'حماية الطلاء PPF' },
    { id: 'interior', labelEn: 'Interior & Workmanship', labelAr: 'المقصورة والتنجيد' },
    { id: 'service', labelEn: 'Studio Service', labelAr: 'خدمة الاستوديو' },
    { id: 'home', labelEn: 'Home & Villa Film', labelAr: 'عوازل الفلل والمنازل' },
  ];

  const filteredReviews = reviewsData.filter((rev) => {
    if (activeTheme === 'all') return true;
    return rev.theme === activeTheme;
  });

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      {/* 1. HERO HEADER WITH RATING CARD */}
      <section className="relative pt-36 pb-20 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-1.5 h-1.5 bg-[#FCC101]" />
                {dict.reviews.badge}
              </div>
              <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-4">
                {isAr ? 'تقييمات وتجارب العملاء الموثقة' : 'Verified Client Reviews & Feedback'}
              </h1>
              <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed">
                {isAr
                  ? 'آراء وتجارب حقيقية موثقة من أصحاب السيارات والمنازل والشركات في الرياض.'
                  : 'Authentic Google review feedback from Riyadh vehicle owners, homeowners, and business clients.'}
              </p>
            </div>

            {/* Rating Summary Card */}
            <div className="bg-neutral-900 p-8 border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center gap-6 shadow-2xl flex-shrink-0">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-[#FCC101] flex items-center justify-center font-black text-neutral-950 text-2xl">
                  4.9
                </div>
                <div className="flex flex-col">
                  <div className="flex text-[#FCC101] text-base tracking-tight mb-1">
                    ★★★★★
                  </div>
                  <span className="text-xs font-bold text-neutral-200">
                    160+ Google Reviews
                  </span>
                </div>
              </div>

              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 text-xs font-bold uppercase tracking-wider bg-neutral-950 text-white border border-neutral-700 hover:border-[#FCC101] hover:text-[#FCC101] transition-colors"
              >
                {dict.reviews.ctaGoogle} ↗
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. THEME FILTER TABS & REVIEWS GRID */}
      <section className="py-20 bg-neutral-950">
        <Container>
          {/* Theme Filter Navigation */}
          <div className="flex flex-wrap gap-2.5 mb-14 border-b border-neutral-800 pb-6">
            {themeTabs.map((tab) => {
              const isActive = tab.id === activeTheme;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTheme(tab.id)}
                  className={`px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${isActive
                      ? 'bg-[#FCC101] text-neutral-950 border-[#FCC101] shadow-lg shadow-[#FCC101]/20'
                      : 'bg-neutral-900/80 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white'
                    }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>

          {/* Reviews Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredReviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-neutral-900 border border-neutral-800 p-8 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 shadow-xl relative group"
              >
                <div>
                  {/* Rating Stars & Verified Badge */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex text-[#FCC101] text-sm tracking-wide">
                      {'★'.repeat(rev.rating)}
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-neutral-300 bg-neutral-950 px-2.5 py-1 border border-neutral-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      Verified Google Review
                    </span>
                  </div>

                  {/* Highlight Quote */}
                  <div className="text-base font-bold text-white mb-3 leading-snug">
                    &ldquo;{isAr ? rev.highlightAr : rev.highlightEn}&rdquo;
                  </div>

                  {/* Comment Body */}
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-normal mb-8">
                    {isAr ? rev.commentAr : rev.commentEn}
                  </p>
                </div>

                {/* Reviewer Meta Footer */}
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold text-white">{rev.name}</div>
                    {rev.vehicleOrProperty && (
                      <div className="text-xs text-[#FCC101]/90 font-semibold mt-0.5">
                        {rev.vehicleOrProperty}
                      </div>
                    )}
                  </div>
                  <div className="w-9 h-9 rounded-full bg-neutral-950 border border-neutral-800 flex items-center justify-center text-xs font-black text-neutral-400">
                    {rev.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 3. REVIEWS PAGE CTA */}
      <section className="py-20 bg-neutral-900/80 border-t border-neutral-800">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6">
            {isAr ? 'تجربة راقية وحماية مضمونة بالرياض' : 'Experience the Sun Bloxx Standard'}
          </h2>
          <p className="text-base text-neutral-300 mb-8 font-normal">
            {isAr
              ? 'احصل على استشارة وسعر مخصص لسيارتك أو مبناك من فريق استوديو صن بلوكس اليوم.'
              : 'Contact our team for expert advice, transparent pricing, or immediate studio booking.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={`/${locale}/contact`}>{dict.nav.getQuote}</Button>
            <a
              href="https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20saw%20your%20reviews%20and%20would%20like%20a%20quote."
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
