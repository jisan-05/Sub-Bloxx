'use client';

import React from 'react';
import Image from 'next/image';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export const Hero: React.FC<HeroProps> = ({ locale, dict }) => {
  const isAr = locale === 'ar';

  return (
    <section className="relative min-h-[90vh] sm:min-h-screen flex items-end pb-16 sm:pb-20 lg:pb-28 overflow-hidden bg-neutral-950 pt-28 sm:pt-36">
      {/* Background Image & Optimized Mobile/Desktop Lighting Scrim */}
      <div className="absolute inset-0 z-0 select-none">
        <Image
          src="/images/sun-bloxx-riyadh-hero-car-tint.webp"
          alt="Sun Bloxx Luxury Automotive Tinting & Protection Studio Riyadh"
          fill
          priority
          className="object-cover object-[75%_center] sm:object-center brightness-105"
          sizes="100vw"
        />
        {/* Mobile Scrim (Vertical gradient so car photo shows through) & Desktop Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/85 via-neutral-950/55 to-neutral-950/95 sm:bg-gradient-to-r sm:from-neutral-950 sm:via-neutral-950/75 sm:to-neutral-950/20 rtl:sm:from-neutral-950/20 rtl:sm:to-neutral-950" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-neutral-950/40" />
      </div>

      {/* Gold top accent line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#FCC101] z-10" />

      <Container className="relative z-10 w-full">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start">

          {/* Location & Studio Badge */}
          <div className="flex items-center gap-2.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FCC101] animate-pulse" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#FCC101]">
              {dict.hero.locationBadge}
            </span>
          </div>

          {/* Three-Line Cinematic Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black text-white tracking-tight leading-[1.12] mb-6">
            <span className="block">{dict.hero.titleLine1}</span>
            <span className="block text-[#FCC101]">{dict.hero.titleLine2}</span>
            <span className="block text-neutral-300">{dict.hero.titleLine3}</span>
          </h1>

          {/* Gold Divider */}
          <div className="w-12 h-[2px] bg-[#FCC101] mb-6" />

          {/* Subtitle */}
          <p className="text-sm sm:text-lg text-neutral-300 leading-relaxed max-w-xl mb-6 font-normal">
            {dict.hero.subtitle}
          </p>

          {/* Pillar Badge Tags (Instant Visual Recognition: Cars, PPF, Homes, Offices) */}
          <div className="flex flex-wrap items-center gap-2 mb-8">
            {[
              isAr ? 'تظليل نانو سيراميك' : 'Nano Ceramic Tint',
              isAr ? 'حماية طلاء PPF' : 'Paint Protection Film',
              isAr ? 'عوازل المنازل والمكاتب' : 'Homes & Offices',
            ].map((pillar, idx) => (
              <span
                key={idx}
                className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] sm:text-xs font-bold text-neutral-200 bg-neutral-950/90 border border-neutral-800 backdrop-blur-md"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FCC101]" />
                {pillar}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-10">
            {/* Primary Quote CTA */}
            <a
              href={`/${locale}/contact`}
              className="inline-flex items-center justify-center px-8 py-4 bg-[#FCC101] text-neutral-950 text-sm font-black uppercase tracking-[0.12em] hover:bg-[#E5AF01] transition-colors duration-200 text-center shadow-xl"
            >
              {dict.hero.ctaPrimary}
            </a>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20would%20like%20a%20free%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 text-sm font-bold uppercase tracking-[0.1em] text-white bg-neutral-950/80 border border-neutral-700 hover:border-white transition-colors duration-200 text-center"
            >
              <svg className="w-4 h-4 fill-[#25D366] flex-shrink-0" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              <span>{dict.hero.ctaSecondary}</span>
            </a>
          </div>

          {/* Trust Footer */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">
            <span className="flex items-center gap-2">
              <span className="text-[#FCC101]">★★★★★</span>
              <span className="text-white font-bold">4.9</span>
              <span>· 160+ Google Reviews</span>
            </span>
            <span className="hidden sm:block w-px h-3 bg-neutral-800" />
            <span>Riyadh · Open daily until 11 PM</span>
          </div>

        </div>
      </Container>
    </section>
  );
};
