'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { projectsData } from '@/lib/data/projects';
import { ProjectFilterCategory } from '@/types';

interface ProjectsSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ locale, dict }) => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('all');

  const filterTabs: { id: ProjectFilterCategory; label: string }[] = [
    { id: 'all', label: dict.projects.filterAll },
    { id: 'automotive', label: dict.projects.filterAutomotive },
    { id: 'ppf', label: dict.projects.filterPpf },
    { id: 'tint', label: dict.projects.filterTint },
    { id: 'home', label: dict.projects.filterHome },
    { id: 'office', label: dict.projects.filterOffice },
  ];

  const filteredProjects = projectsData.filter((proj) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'automotive') return proj.category === 'automotive' || proj.filterCategory === 'automotive';
    return proj.filterCategory === activeFilter;
  });

  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.projects.badge}
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {dict.projects.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-neutral-400 max-w-md">
            {dict.projects.subtitle}
          </p>
        </div>

        {/* Filter Navigation Tabs */}
        <div className="flex flex-wrap gap-2 sm:gap-3 mb-12 border-b border-neutral-800 pb-6">
          {filterTabs.map((tab) => {
            const isActive = tab.id === activeFilter;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 sm:px-5 py-2 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#FCC101] text-neutral-950 border-[#FCC101] shadow-md shadow-[#FCC101]/20'
                    : 'bg-neutral-900/80 text-neutral-400 border-neutral-800 hover:border-neutral-700 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group flex flex-col bg-neutral-900 border border-neutral-800 hover:border-[#FCC101]/60 transition-all duration-300 overflow-hidden shadow-lg"
            >
              {/* Project Image */}
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-neutral-950">
                <Image
                  src={project.image}
                  alt={locale === 'ar' ? project.titleAr : project.titleEn}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-95 group-hover:brightness-100"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/80 via-transparent to-transparent" />
                
                {/* Category Pill */}
                <span className="absolute top-3 left-3 rtl:left-auto rtl:right-3 bg-neutral-950/90 backdrop-blur-md px-2.5 py-1 text-[11px] font-bold text-[#FCC101] border border-neutral-800 uppercase tracking-wider">
                  {locale === 'ar' ? project.tagAr : project.tagEn}
                </span>
              </div>

              {/* Project Details */}
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-[#FCC101] transition-colors leading-snug mb-3">
                    {locale === 'ar' ? project.titleAr : project.titleEn}
                  </h3>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs font-semibold text-neutral-400">
                  <span className="capitalize">{project.category}</span>
                  <Link
                    href={`/${locale}/services/${project.serviceSlug}`}
                    className="text-[#FCC101] hover:underline flex items-center gap-1"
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
  );
};
