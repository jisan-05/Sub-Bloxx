import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface ServiceCategoriesProps {
  locale: Locale;
  dict: Dictionary;
}

export const ServiceCategories: React.FC<ServiceCategoriesProps> = ({ locale, dict }) => {
  const categories = [
    {
      id: 'automotive',
      title: dict.serviceCategories.automotive.title,
      features: dict.serviceCategories.automotive.features,
      description: dict.serviceCategories.automotive.description,
      cta: dict.serviceCategories.automotive.cta,
      image: '/images/sun-bloxx-service-automotive.webp',
      href: `/${locale}/services/nano-ceramic-tint`,
      badge: '01 / AUTOMOTIVE',
      pillColor: 'border-[#FCC101]/40 text-[#FCC101]',
      highlights: ['Nano Ceramic Tint', 'Self-Healing PPF', 'Leather & Dashboard Shield']
    },
    {
      id: 'home',
      title: dict.serviceCategories.home.title,
      features: dict.serviceCategories.home.features,
      description: dict.serviceCategories.home.description,
      cta: dict.serviceCategories.home.cta,
      image: '/images/sun-bloxx-service-home.webp',
      href: `/${locale}/services/home-window-film`,
      badge: '02 / RESIDENTIAL',
      pillColor: 'border-neutral-700 text-neutral-300',
      highlights: ['Villa Solar Defense', 'Interior UV Protection', 'Daytime Privacy']
    },
    {
      id: 'office',
      title: dict.serviceCategories.office.title,
      features: dict.serviceCategories.office.features,
      description: dict.serviceCategories.office.description,
      cta: dict.serviceCategories.office.cta,
      image: '/images/sun-bloxx-service-office.webp',
      href: `/${locale}/services/office-commercial-film`,
      badge: '03 / COMMERCIAL',
      pillColor: 'border-neutral-700 text-neutral-300',
      highlights: ['Corporate Facade Film', 'Glare Elimination', 'HVAC Energy Efficiency']
    }
  ];

  return (
    <section className="py-24 bg-neutral-950 relative overflow-hidden border-b border-neutral-900">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.serviceCategories.badge}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight">
              {dict.serviceCategories.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            {dict.serviceCategories.subtitle}
          </p>
        </div>

        {/* 3 Editorial Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="group relative flex flex-col bg-neutral-900 border border-neutral-800 hover:border-[#FCC101]/60 transition-all duration-500 overflow-hidden shadow-2xl"
            >
              {/* Image Container with Editorial Aspect Ratio */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-950">
                <Image
                  src={cat.image}
                  alt={cat.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />
                
                {/* Category Number Badge */}
                <div className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-950/90 backdrop-blur-md px-3 py-1 text-xs font-mono font-bold tracking-widest text-[#FCC101] border border-neutral-800">
                  {cat.badge}
                </div>
              </div>

              {/* Card Content Area */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  {/* Category Title */}
                  <h3 className="text-2xl font-black text-white group-hover:text-[#FCC101] transition-colors tracking-tight mb-2">
                    {cat.title}
                  </h3>

                  {/* Highlight Subtitle Line */}
                  <div className="text-xs sm:text-sm font-semibold text-[#FCC101] tracking-wide mb-4">
                    {cat.features}
                  </div>

                  {/* Description */}
                  <p className="text-sm text-neutral-400 leading-relaxed mb-6 font-normal">
                    {cat.description}
                  </p>

                  {/* Feature Highlights Badges */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {cat.highlights.map((h, i) => (
                      <span
                        key={i}
                        className="text-xs text-neutral-300 bg-neutral-950 px-2.5 py-1 border border-neutral-800"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer Link */}
                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                  <Link
                    href={cat.href}
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#FCC101] transition-colors"
                  >
                    <span>{cat.cta}</span>
                    <span className="text-[#FCC101] transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
