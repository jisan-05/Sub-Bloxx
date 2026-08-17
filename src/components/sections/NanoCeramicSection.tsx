import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

interface NanoCeramicSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const NanoCeramicSection: React.FC<NanoCeramicSectionProps> = ({ locale, dict }) => {
  const features = dict.nanoCeramic.features;

  const featureIcons = [
    // Heat control icon
    <svg key="heat" className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>,
    // UV protection icon
    <svg key="uv" className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>,
    // Glare reduction icon
    <svg key="glare" className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>,
    // Privacy icon
    <svg key="privacy" className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>,
    // Premium appearance icon
    <svg key="appearance" className="w-5 h-5 text-[#FCC101]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  ];

  return (
    <section className="py-24 bg-neutral-900/60 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Editorial Image Composition (7 Cols) */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[16/10] w-full border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl group">
              <Image
                src="/images/sun-bloxx-riyadh-nano-ceramic-window-tint.webp"
                alt="Nano Ceramic Window Tinting by Sun Bloxx Riyadh"
                fill
                className="object-cover group-hover:scale-102 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-neutral-950/30" />
              
              {/* Floating Quality Badge */}
              <div className="absolute bottom-6 left-6 rtl:left-auto rtl:right-6 bg-neutral-950/90 backdrop-blur-md p-4 border border-neutral-800 max-w-xs">
                <span className="text-xs uppercase font-mono tracking-widest text-[#FCC101] font-bold block mb-1">
                  Optical Ceramic Technology
                </span>
                <span className="text-xs text-neutral-300 leading-snug">
                  Maximum solar heat rejection with zero electronic signal interference.
                </span>
              </div>
            </div>

            {/* Inset Detail Badge */}
            <div className="hidden sm:block absolute -bottom-6 -right-6 rtl:-right-auto rtl:-left-6 w-48 aspect-video border-2 border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl">
              <Image
                src="/images/sun-bloxx-riyadh-nano-ceramic-installation.webp"
                alt="Precision Ceramic Tint Installation"
                fill
                className="object-cover"
                sizes="192px"
              />
              <div className="absolute inset-0 bg-neutral-950/40" />
              <span className="absolute bottom-2 left-2 rtl:left-auto rtl:right-2 text-[10px] uppercase font-bold text-white bg-neutral-950/80 px-2 py-0.5 border border-neutral-800">
                Studio Quality
              </span>
            </div>
          </div>

          {/* Right Column: Editorial Copy & 5 Features (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4 w-fit">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.nanoCeramic.badge}
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight mb-4">
              {dict.nanoCeramic.title}
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-8">
              {dict.nanoCeramic.description}
            </p>

            {/* 5 Focus Points */}
            <div className="flex flex-col gap-4 mb-8">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3.5 p-3 bg-neutral-950/70 border border-neutral-800/80 hover:border-neutral-700 transition-colors"
                >
                  <div className="w-9 h-9 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center flex-shrink-0 mt-0.5">
                    {featureIcons[idx] || (
                      <span className="text-[#FCC101] font-bold text-xs">✓</span>
                    )}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white mb-0.5 tracking-tight">
                      {feat.title}
                    </h4>
                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {feat.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
              <Button href={`/${locale}/contact`} size="md">
                {dict.nanoCeramic.cta}
              </Button>
              <Link
                href={`/${locale}/projects`}
                className="text-xs sm:text-sm font-bold uppercase tracking-wider text-neutral-300 hover:text-[#FCC101] transition-colors py-2 px-3"
              >
                {dict.nanoCeramic.ctaSecondary} →
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
