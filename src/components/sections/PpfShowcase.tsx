import React from 'react';
import Image from 'next/image';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';

interface PpfShowcaseProps {
  locale: Locale;
  dict: Dictionary;
}

export const PpfShowcase: React.FC<PpfShowcaseProps> = ({ locale, dict }) => {
  const features = dict.ppf.features;

  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: PPF Service Details & Features (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.ppf.badge}
            </div>

            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-6">
              {dict.ppf.title}
            </h2>

            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed mb-8">
              {dict.ppf.description}
            </p>

            {/* 4 Feature Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mb-10">
              {features.map((feat, idx) => (
                <div
                  key={idx}
                  className="p-4 bg-neutral-900/80 border border-neutral-800/80 flex flex-col justify-between"
                >
                  <div className="w-7 h-7 rounded bg-neutral-950 border border-neutral-800 flex items-center justify-center text-[#FCC101] font-mono text-xs font-bold mb-3">
                    0{idx + 1}
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5 tracking-tight">
                    {feat.title}
                  </h4>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Button href={`/${locale}/services/ppf`} size="md">
                {dict.ppf.cta}
              </Button>
              <Button href={`/${locale}/contact`} variant="outline" size="md">
                {dict.ppf.ctaSecondary}
              </Button>
            </div>
          </div>

          {/* Right Column: Dual Images Composition (6 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 relative">
            {/* Image 1: Installation */}
            <div className="relative aspect-[4/5] border border-neutral-800 bg-neutral-900 overflow-hidden shadow-2xl group">
              <Image
                src="/images/sun-bloxx-riyadh-ppf-installation.webp"
                alt="Precision PPF Installation at Sun Bloxx Studio"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-950/90 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-neutral-200 border border-neutral-800">
                <span className="text-[#FCC101] mr-1 rtl:mr-0 rtl:ml-1">●</span> Installation Process
              </div>
            </div>

            {/* Image 2: Finished Car */}
            <div className="relative aspect-[4/5] sm:translate-y-8 border border-neutral-800 bg-neutral-900 overflow-hidden shadow-2xl group">
              <Image
                src="/images/sun-bloxx-riyadh-ppf-finished-car.webp"
                alt="Showroom Mirror Gloss PPF Finish"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-950/90 backdrop-blur-md px-3 py-1.5 text-xs font-bold text-[#FCC101] border border-neutral-800">
                Showroom Gloss Finish
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
