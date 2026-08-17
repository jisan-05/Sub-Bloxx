'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { ProjectFilterCategory, ProjectItem } from '@/types';
import { projectsData } from '@/lib/data/projects';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

interface ProjectsViewProps {
  locale: Locale;
  dict: Dictionary;
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ locale, dict }) => {
  const isAr = locale === 'ar';
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('all');

  const filterTabs: { id: ProjectFilterCategory; labelEn: string; labelAr: string }[] = [
    { id: 'all', labelEn: 'All Projects', labelAr: 'جميع المشاريع' },
    { id: 'automotive', labelEn: 'Automotive', labelAr: 'السيارات' },
    { id: 'tint', labelEn: 'Tint', labelAr: 'التظليل' },
    { id: 'ppf', labelEn: 'PPF', labelAr: 'حماية PPF' },
    { id: 'interior', labelEn: 'Interior', labelAr: 'المقصورة والتنجيد' },
    { id: 'home', labelEn: 'Home', labelAr: 'المنازل' },
    { id: 'office', labelEn: 'Office', labelAr: 'المكاتب' },
  ];

  const filteredProjects = projectsData.filter((proj) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'automotive') {
      return proj.category === 'automotive' || proj.filterCategory === 'automotive';
    }
    return proj.filterCategory === activeFilter;
  });

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.projects.badge}
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isAr ? 'معرض أعمالنا بالرياض' : 'Our Works & Projects Portfolio'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              {isAr
                ? 'استعرض مشاريعنا المنفذة على السيارات الفاخرة والفلل السكنية والمباني والمكاتب التجارية بالرياض.'
                : 'Explore our portfolio of completed installations across automotive protection, residential villas, and commercial spaces in Riyadh.'}
            </p>
          </div>
        </Container>
      </section>

      {/* Main Portfolio Content */}
      <section className="py-20 bg-neutral-950">
        <Container>
          {/* Sophisticated Filter Navigation Bar */}
          <div className="flex flex-wrap gap-2.5 mb-14 border-b border-neutral-800 pb-6">
            {filterTabs.map((tab) => {
              const isActive = tab.id === activeFilter;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                    isActive
                      ? 'bg-[#FCC101] text-neutral-950 border-[#FCC101] shadow-lg shadow-[#FCC101]/20'
                      : 'bg-neutral-900/80 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white'
                  }`}
                >
                  {isAr ? tab.labelAr : tab.labelEn}
                </button>
              );
            })}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group flex flex-col bg-neutral-900 border border-neutral-800 hover:border-[#FCC101]/60 transition-all duration-300 overflow-hidden shadow-2xl"
              >
                {/* Image Showcase with Hover Zoom */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                  <Image
                    src={project.image}
                    alt={isAr ? project.titleAr : project.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-950/90 backdrop-blur-md px-3 py-1 text-xs font-bold text-[#FCC101] border border-neutral-800 uppercase tracking-wider">
                    {isAr ? project.tagAr : project.tagEn}
                  </span>
                </div>

                {/* Project Details */}
                <div className="p-7 flex flex-col justify-between flex-grow">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-[#FCC101] transition-colors leading-tight mb-3">
                      {isAr ? project.titleAr : project.titleEn}
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-normal mb-6">
                      {isAr ? project.descAr : project.descEn}
                    </p>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs font-semibold text-neutral-400">
                    <span className="uppercase tracking-wider text-neutral-500 font-mono">
                      {project.category}
                    </span>
                    <Link
                      href={`/${locale}/services/${project.serviceSlug}`}
                      className="text-[#FCC101] hover:underline flex items-center gap-1 font-bold"
                    >
                      <span>{dict.projects.viewProject}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Portfolio CTA Section */}
      <section className="py-20 bg-neutral-900/80 border-t border-neutral-800">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6">
            {isAr ? 'جاهز لبدء مشروعك معنا؟' : 'Ready to Start Your Project?'}
          </h2>
          <p className="text-base text-neutral-300 mb-8 font-normal">
            {isAr
              ? 'احصل على عرض سعر مخصص مجاناً لسيارتك أو عقارك بالرياض اليوم.'
              : 'Contact our team for a free quote, expert recommendation, or studio booking.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={`/${locale}/contact`}>{dict.nav.getQuote}</Button>
            <a
              href="https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20a%20quote."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-green-500 transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+966581098541"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#FCC101] border border-neutral-800 hover:border-[#FCC101] transition-colors"
            >
              Call +966 58 109 8541
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
};
