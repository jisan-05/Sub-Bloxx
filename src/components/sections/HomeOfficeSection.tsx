import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface HomeOfficeSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const HomeOfficeSection: React.FC<HomeOfficeSectionProps> = ({ locale, dict }) => {
  return (
    <section className="py-24 bg-neutral-900/50 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 bg-[#FCC101]" />
            {dict.homeOffice.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {dict.homeOffice.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-300">
            {dict.homeOffice.subtitle}
          </p>
        </div>

        {/* Sophisticated Split Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Side 1: Residential / Home */}
          <div className="flex flex-col bg-neutral-950 border border-neutral-800 overflow-hidden shadow-2xl group hover:border-neutral-700 transition-all duration-300">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
              <Image
                src="/images/sun-bloxx-riyadh-home-window-film.webp"
                alt="Residential Villa Window Solar Film Riyadh"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
              <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-900/90 backdrop-blur-md text-[#FCC101] text-xs font-bold px-3 py-1 uppercase tracking-wider border border-neutral-800">
                {dict.homeOffice.home.tag}
              </span>
            </div>

            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
                  {dict.homeOffice.home.title}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-normal">
                  {dict.homeOffice.home.description}
                </p>

                {/* Bullet Points */}
                <ul className="flex flex-col gap-2.5 mb-8">
                  {dict.homeOffice.home.points.map((pt, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FCC101] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-800/80">
                <Link
                  href={`/${locale}/services/home-window-film`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FCC101] hover:underline"
                >
                  <span>{dict.homeOffice.home.cta}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Side 2: Commercial / Office */}
          <div className="flex flex-col bg-neutral-950 border border-neutral-800 overflow-hidden shadow-2xl group hover:border-neutral-700 transition-all duration-300">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-900">
              <Image
                src="/images/sun-bloxx-riyadh-office-window-film.webp"
                alt="Corporate Office Facade and Privacy Window Film Riyadh"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/20 to-transparent" />
              <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-900/90 backdrop-blur-md text-[#FCC101] text-xs font-bold px-3 py-1 uppercase tracking-wider border border-neutral-800">
                {dict.homeOffice.office.tag}
              </span>
            </div>

            <div className="p-8 flex flex-col justify-between flex-grow">
              <div>
                <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
                  {dict.homeOffice.office.title}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-normal">
                  {dict.homeOffice.office.description}
                </p>

                {/* Bullet Points */}
                <ul className="flex flex-col gap-2.5 mb-8">
                  {dict.homeOffice.office.points.map((pt, i) => (
                    <li key={i} className="flex items-center gap-3 text-xs sm:text-sm text-neutral-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FCC101] flex-shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-neutral-800/80">
                <Link
                  href={`/${locale}/services/office-commercial-film`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FCC101] hover:underline"
                >
                  <span>{dict.homeOffice.office.cta}</span>
                  <span>→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
