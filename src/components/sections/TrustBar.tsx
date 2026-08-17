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
      top: '4.9',
      topSuffix: '★',
      stars: '★★★★★',
      sub: 'Google Rating',
    },
    {
      top: '160',
      topSuffix: '+',
      sub: dict.trustBar.reviews,
      tag: 'Verified Feedback',
    },
    {
      top: '11',
      topSuffix: 'PM',
      sub: 'Open Daily',
      tag: 'Riyadh Studio',
    },
    {
      top: '3',
      topSuffix: '×',
      sub: dict.trustBar.coverage,
      tag: 'Cars · Homes · Offices',
    },
  ];

  return (
    <div className="bg-[#0D0D0D] border-b border-neutral-800/80 py-4 sm:py-5 relative z-20">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-2 md:gap-y-0 md:gap-x-0 md:divide-x divide-neutral-800/60 rtl:md:divide-x-reverse">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className={`flex items-center gap-3 px-2 sm:px-4 md:px-6 ${idx >= 2 ? 'border-t border-neutral-800/60 pt-4 md:border-t-0 md:pt-0' : ''
                }`}
            >
              <div className="flex items-baseline font-black text-white text-2xl sm:text-3xl tracking-tight flex-shrink-0">
                <span>{stat.top}</span>
                <span className="text-[#FCC101] text-xl sm:text-2xl font-bold ml-0.5 rtl:ml-0 rtl:mr-0.5">
                  {stat.topSuffix}
                </span>
              </div>
              <div className="flex flex-col min-w-0">
                {stat.stars ? (
                  <span className="text-[#FCC101] text-xs leading-none mb-1">
                    {stat.stars}
                  </span>
                ) : (
                  <span className="text-xs font-bold text-neutral-200 leading-tight mb-0.5 truncate">
                    {stat.sub}
                  </span>
                )}
                <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-neutral-500 font-semibold truncate">
                  {stat.stars ? stat.sub : stat.tag}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};
