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
    <section className="py-24 lg:py-32 bg-neutral-950 border-b border-neutral-800/60 relative overflow-hidden">
      {/* Subtle background grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(#FCC101 1px, transparent 1px), linear-gradient(90deg, #FCC101 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      <Container className="relative">
        {/* Header */}
        <div className="mb-16 lg:mb-20">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-6 h-[2px] bg-[#FCC101]" />
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#FCC101]">
              {dict.process.badge}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight max-w-2xl">
            {dict.process.title}
          </h2>
        </div>

        {/* Steps — horizontal timeline on desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-800/40">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="bg-neutral-950 p-8 lg:p-10 flex flex-col gap-6 group hover:bg-neutral-900/50 transition-colors duration-300 relative"
            >
              {/* Step number — very large, background-like */}
              <div className="text-6xl lg:text-7xl font-black font-mono text-neutral-800 group-hover:text-neutral-700 transition-colors leading-none select-none">
                {step.number}
              </div>

              {/* Gold accent line — grows on hover */}
              <div className="w-8 h-[2px] bg-[#FCC101]/40 group-hover:bg-[#FCC101] group-hover:w-12 transition-all duration-300" />

              <div>
                <h3 className="text-lg font-bold text-white mb-2 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
