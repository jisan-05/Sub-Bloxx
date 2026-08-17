import React from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { reviewsData } from '@/lib/data/reviews';

interface ReviewsSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({ locale, dict }) => {
  return (
    <section className="py-24 bg-neutral-900/60 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Section Top Header with Google Rating Badge */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.reviews.badge}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
              {dict.reviews.title}
            </h2>
            <p className="text-sm sm:text-base text-neutral-300">
              {dict.reviews.subtitle}
            </p>
          </div>

          {/* Rating Summary Card */}
          <div className="bg-neutral-950 p-6 border border-neutral-800 flex flex-col sm:flex-row items-start sm:items-center gap-6 shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded bg-[#FCC101] flex items-center justify-center font-black text-neutral-950 text-xl">
                4.9
              </div>
              <div className="flex flex-col">
                <div className="flex text-[#FCC101] text-sm tracking-tight">
                  ★★★★★
                </div>
                <span className="text-xs font-bold text-neutral-300">
                  {dict.reviews.totalCount}
                </span>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/NgvyTy5t1ub75oo3A"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-xs font-bold uppercase tracking-wider bg-neutral-900 text-white border border-neutral-700 hover:border-[#FCC101] hover:text-[#FCC101] transition-colors"
            >
              {dict.reviews.ctaGoogle} ↗
            </a>
          </div>
        </div>

        {/* Reviews Cards Grid — 3 on desktop, 2 on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {reviewsData.slice(0, 3).map((rev, index) => (
            <div
              key={rev.id}
              className={`bg-neutral-950 border border-neutral-800/90 p-8 flex flex-col justify-between hover:border-neutral-700 transition-all duration-300 shadow-lg relative group${index === 2 ? ' hidden lg:flex' : ''}`}
            >
              <div>
                {/* Stars & Verified Badge */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex text-[#FCC101] text-sm tracking-wide">
                    {'★'.repeat(rev.rating)}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-400 bg-neutral-900 px-2 py-0.5 border border-neutral-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    Verified
                  </span>
                </div>

                {/* Highlight Quote */}
                <div className="text-sm font-bold text-white mb-3">
                  &ldquo;{locale === 'ar' ? rev.highlightAr : rev.highlightEn}&rdquo;
                </div>

                {/* Main Excerpt */}
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed font-normal mb-6">
                  {locale === 'ar' ? rev.commentAr : rev.commentEn}
                </p>
              </div>

              {/* Reviewer Meta */}
              <div className="pt-4 border-t border-neutral-900 flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold text-white">{rev.name}</div>
                  {rev.vehicleOrProperty && (
                    <div className="text-xs text-[#FCC101]/90 font-medium mt-0.5">
                      {rev.vehicleOrProperty}
                    </div>
                  )}
                </div>
                <div className="w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-400">
                  {rev.name.charAt(0)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
