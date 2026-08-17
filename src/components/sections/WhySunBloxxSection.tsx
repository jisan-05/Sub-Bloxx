import React from 'react';
import Image from 'next/image';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface WhySunBloxxSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const WhySunBloxxSection: React.FC<WhySunBloxxSectionProps> = ({ dict }) => {
  const items = dict.whySunBloxx.items;

  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 bg-[#FCC101]" />
            {dict.whySunBloxx.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {dict.whySunBloxx.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-300">
            {dict.whySunBloxx.subtitle}
          </p>
        </div>

        {/* Studio Workshop Imagery & Pillars Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-16">
          {/* Studio Photography Showcase (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative aspect-[16/10] border border-neutral-800 bg-neutral-900 overflow-hidden shadow-2xl group">
              <Image
                src="/images/sun-bloxx-riyadh-premium-workshop.webp"
                alt="Sun Bloxx Premium Controlled Studio in Riyadh"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 text-xs font-bold text-white bg-neutral-950/80 px-2.5 py-1 border border-neutral-800">
                Climate-Controlled Studio
              </span>
            </div>

            <div className="relative aspect-[16/9] border border-neutral-800 bg-neutral-900 overflow-hidden shadow-2xl group">
              <Image
                src="/images/sun-bloxx-riyadh-technician-car-protection.webp"
                alt="Certified Technician Installation at Sun Bloxx"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 text-xs font-bold text-[#FCC101] bg-neutral-950/80 px-2.5 py-1 border border-neutral-800">
                Professional Precision Workmanship
              </span>
            </div>
          </div>

          {/* 5 Core Pillars (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {items.map((item, idx) => (
              <div
                key={idx}
                className="p-5 sm:p-6 bg-neutral-900/90 border border-neutral-800/90 hover:border-[#FCC101]/50 transition-colors flex items-start gap-4 shadow-md"
              >
                <div className="w-9 h-9 rounded bg-neutral-950 border border-neutral-800 flex items-center justify-center font-mono font-bold text-xs text-[#FCC101] flex-shrink-0 mt-0.5">
                  0{idx + 1}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-white mb-1 tracking-tight">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
