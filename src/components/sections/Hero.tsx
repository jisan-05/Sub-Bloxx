'use client';

import React from 'react';
import Image from 'next/image';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

interface HeroProps {
  locale: Locale;
  dict: Dictionary;
}

export const Hero: React.FC<HeroProps> = ({ locale, dict }) => {
  return (
    <section className="relative min-h-[90vh] lg:min-h-[95vh] flex items-center pt-28 pb-20 overflow-hidden bg-neutral-950">
      {/* Cinematic Background Image & Lighting */}
      <div className="absolute inset-0 z-0 select-none">
        <Image
          src="/images/sun-bloxx-riyadh-hero-car-tint.webp"
          alt="Sun Bloxx Luxury Automotive and Architectural Tint Studio Riyadh"
          fill
          priority
          className="object-cover object-center scale-100 transition-transform duration-1000"
          sizes="100vw"
        />
        {/* Layered Vignette and Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/85 to-neutral-950/40 rtl:bg-gradient-to-l" />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-neutral-950/80" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(252,193,1,0.06),transparent_60%)]" />
      </div>

      <Container className="relative z-10 w-full">
        <div className="max-w-3xl flex flex-col items-start text-start">
          {/* Top Location & Quality Badge */}
          <div className="inline-flex items-center gap-3 px-3.5 py-1.5 bg-neutral-900/90 border border-neutral-800 backdrop-blur-md mb-6">
            <span className="w-2 h-2 rounded-full bg-[#FCC101] animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#FCC101]">
              {dict.hero.locationBadge}
            </span>
          </div>

          {/* Three-Line Cinematic Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-[1.08] mb-6">
            <span className="block text-white">{dict.hero.titleLine1}</span>
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FCC101] via-[#FCE38A] to-[#FCC101]">
              {dict.hero.titleLine2}
            </span>
            <span className="block text-neutral-200">{dict.hero.titleLine3}</span>
          </h1>

          {/* Supporting Copy */}
          <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed font-normal max-w-2xl mb-8">
            {dict.hero.subtitle}
          </p>

          {/* Dedicated Pillar Badge: Cars • Homes • Offices */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 mb-8">
            {dict.hero.pillars.split('•').map((pillar, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs sm:text-sm font-semibold tracking-wide text-neutral-200 bg-neutral-900/80 border border-neutral-800/90 hover:border-[#FCC101]/40 transition-colors"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#FCC101]" />
                {pillar.trim()}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10">
            <Button href={`/${locale}/contact`} size="lg" className="w-full sm:w-auto text-center justify-center">
              {dict.hero.ctaPrimary}
            </Button>
            <a
              href="https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20would%20like%20a%20free%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-neutral-100 bg-neutral-900/90 border border-neutral-700 hover:border-[#FCC101] hover:text-[#FCC101] transition-all duration-200"
            >
              <svg className="w-4 h-4 fill-current text-green-500" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              <span>{dict.hero.ctaSecondary}</span>
            </a>
          </div>

          {/* Trust Line */}
          <div className="pt-6 border-t border-neutral-800/80 w-full flex flex-wrap items-center gap-4 text-xs sm:text-sm text-neutral-400 font-medium">
            <div className="flex items-center gap-2">
              <span className="text-[#FCC101] font-bold text-base">4.9 ★★★★★</span>
              <span className="text-neutral-300">159+ Google Reviews</span>
            </div>
            <span className="hidden sm:inline-block text-neutral-700">•</span>
            <span className="text-neutral-400">Riyadh Premier Nano Ceramic & PPF Studio</span>
          </div>
        </div>
      </Container>
    </section>
  );
};
