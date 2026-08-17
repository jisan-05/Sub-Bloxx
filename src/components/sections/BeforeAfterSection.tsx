'use client';

import React, { useState } from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { BeforeAfterSlider } from '../ui/BeforeAfterSlider';

interface BeforeAfterSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const BeforeAfterSection: React.FC<BeforeAfterSectionProps> = ({ dict }) => {
  const tabs = [
    {
      id: 'car-tint',
      label: dict.beforeAfter.carTintTab,
      beforeImage: '/images/sun-bloxx-riyadh-car-tint-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-car-tint-after.webp',
      descriptionEn: 'High-rejection nano ceramic tint eliminates cabin greenhouse effect and protects privacy while preserving optical visibility.',
      descriptionAr: 'تظليل نانو سيراميك عالي الأداء يعزل حرارة المقصورة ويمنح الخصوصية الكاملة مع الحفاظ على وضوح الرؤية.',
      specs: ['Thermal Defense', 'Zero Glare', 'Optical Clarity']
    },
    {
      id: 'ppf',
      label: dict.beforeAfter.ppfTab,
      beforeImage: '/images/sun-bloxx-riyadh-ppf-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-ppf-after.webp',
      descriptionEn: 'Self-healing protective film shields factory clearcoat from road gravel chips, sand blasting, and wash swirl marks.',
      descriptionAr: 'فيلم حماية ذاتي المعالجة يحمي طلاء المصنع من حصى الطرق وسافي الرمال ودوائر الغسيل.',
      specs: ['Self-Healing', 'Mirror Gloss', 'Impact Shield']
    },
    {
      id: 'home',
      label: dict.beforeAfter.homeTab,
      beforeImage: '/images/sun-bloxx-riyadh-home-film-before.webp',
      afterImage: '/images/sun-bloxx-riyadh-home-film-after.webp',
      descriptionEn: 'Architectural solar film significantly lowers indoor heat load and harsh light glare across large living room glass panels.',
      descriptionAr: 'عازل حراري معماري يخفض حرارة الصالات والواجهات الزجاجية الكبيرة ويمنع وهج الشمس القوي.',
      specs: ['Heat Reduction', 'UV Block', 'Comfort Living']
    }
  ];

  const [activeTab, setActiveTab] = useState(tabs[0].id);
  const currentTab = tabs.find((t) => t.id === activeTab) || tabs[0];

  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 bg-[#FCC101]" />
            {dict.beforeAfter.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {dict.beforeAfter.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-400">
            {dict.beforeAfter.subtitle}
          </p>
        </div>

        {/* Comparison Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 border ${
                  isActive
                    ? 'bg-[#FCC101] text-neutral-950 border-[#FCC101] shadow-lg shadow-[#FCC101]/20'
                    : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Comparison Slider Box */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-neutral-900 p-2 sm:p-4 border border-neutral-800 shadow-2xl">
            <BeforeAfterSlider
              key={currentTab.id}
              beforeImage={currentTab.beforeImage}
              afterImage={currentTab.afterImage}
              beforeLabel={dict.beforeAfter.before}
              afterLabel={dict.beforeAfter.after}
            />

            {/* Micro Details Bar below slider */}
            <div className="mt-4 pt-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4 px-2 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FCC101]" />
                <span className="text-neutral-200 font-semibold">{currentTab.label}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {currentTab.specs.map((s, idx) => (
                  <span
                    key={idx}
                    className="bg-neutral-950 px-2.5 py-1 text-[11px] font-medium text-neutral-300 border border-neutral-800"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
