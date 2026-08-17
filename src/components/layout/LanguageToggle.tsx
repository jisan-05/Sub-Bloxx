'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { Locale } from '@/lib/i18n/config';

interface LanguageToggleProps {
  currentLocale: Locale;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({ currentLocale }) => {
  const pathname = usePathname();
  const router = useRouter();

  const toggleLanguage = () => {
    const nextLocale = currentLocale === 'en' ? 'ar' : 'en';
    const newPathname = pathname.replace(`/${currentLocale}`, `/${nextLocale}`);
    router.push(newPathname || `/${nextLocale}`);
  };

  return (
    <button
      onClick={toggleLanguage}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-neutral-300 hover:text-[#FCC101] border border-neutral-800 hover:border-[#FCC101]/50 bg-neutral-900/60 backdrop-blur-md transition-all duration-200 cursor-pointer"
      aria-label="Toggle language"
    >
      <span className={currentLocale === 'en' ? 'text-[#FCC101] font-bold' : 'text-neutral-400'}>
        EN
      </span>
      <span className="text-neutral-600">|</span>
      <span className={currentLocale === 'ar' ? 'text-[#FCC101] font-bold' : 'text-neutral-400'}>
        العربية
      </span>
    </button>
  );
};
