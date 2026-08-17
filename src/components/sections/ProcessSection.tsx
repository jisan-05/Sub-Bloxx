import React from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface ProcessSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ dict }) => {
  const steps = dict.process.steps;

  return (
    <section className="py-24 bg-neutral-900/40 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 bg-[#FCC101]" />
            {dict.process.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {dict.process.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-300">
            {dict.process.subtitle}
          </p>
        </div>

        {/* 4 Steps Horizontal Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-neutral-950 border border-neutral-800 p-8 flex flex-col justify-between relative group hover:border-[#FCC101]/60 transition-all duration-300 shadow-lg"
            >
              {/* Step Number with Yellow Accent */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-[#FCC101]/90">
                    {step.number}
                  </span>
                  <span className="w-8 h-[2px] bg-neutral-800 group-hover:bg-[#FCC101] transition-colors" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                  {step.title}
                </h3>

                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Progress Indicator line */}
              <div className="mt-8 pt-4 border-t border-neutral-900 flex items-center justify-between text-[11px] font-semibold text-neutral-500">
                <span>Step {idx + 1} of 4</span>
                <span className="text-neutral-600 group-hover:text-[#FCC101] transition-colors">→</span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
