import React from 'react';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  label,
  title,
  subtitle,
  align = 'left',
  light = false,
  className,
}) => {
  const alignment = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={cn('flex flex-col mb-12 lg:mb-16', alignment[align], className)}>
      {label && (
        <div className="flex items-center gap-3 mb-3">
          <span className="w-8 h-[2px] bg-[#FCC101]"></span>
          <span className="text-xs uppercase tracking-widest font-semibold text-[#FCC101]">
            {label}
          </span>
        </div>
      )}
      <h2
        className={cn(
          'text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight',
          light ? 'text-neutral-900' : 'text-white'
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            'mt-4 text-base sm:text-lg max-w-3xl leading-relaxed',
            light ? 'text-neutral-600' : 'text-neutral-400'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};
