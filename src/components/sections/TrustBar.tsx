import React from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface TrustBarProps {
  locale: Locale;
  dict: Dictionary;
}

export const TrustBar: React.FC<TrustBarProps> = ({ dict }) => {
  const stats = [
    {
      top: '4.9★',
      sub: dict.trustBar.rating,
      accent: 'Google Rating',
      icon: (
        <svg className="w-5 h-5 text-[#FCC101]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      )
    },
    {
      top: '159+',
      sub: dict.trustBar.reviews,
      accent: 'Verified Feedback',
      icon: (
        <svg className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      )
    },
    {
      top: 'Certified',
      sub: dict.trustBar.installation,
      accent: 'Precision Studio',
      icon: (
        <svg className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      )
    },
    {
      top: 'Triple Focus',
      sub: dict.trustBar.coverage,
      accent: 'All Surfaces',
      icon: (
        <svg className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    }
  ];

  return (
    <section className="bg-neutral-900/95 border-y border-neutral-800/80 py-7 relative z-20">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-neutral-800/60 rtl:lg:divide-x-reverse">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-4 ${idx > 0 ? 'pt-4 lg:pt-0' : ''} ${
                idx > 0 ? 'lg:px-6' : 'lg:pe-6'
              }`}
            >
              <div className="w-12 h-12 rounded bg-neutral-950 border border-neutral-800 flex items-center justify-center flex-shrink-0 shadow-inner">
                {stat.icon}
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  {stat.top}
                </span>
                <span className="text-xs sm:text-sm font-semibold text-neutral-300">
                  {stat.sub}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
