'use client';

import React from 'react';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { LanguageToggle } from './LanguageToggle';
import { Button } from '../ui/Button';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  locale: Locale;
  dict: Dictionary;
}

export const MobileNav: React.FC<MobileNavProps> = ({
  isOpen,
  onClose,
  locale,
  dict,
}) => {
  if (!isOpen) return null;

  const navLinks = [
    { href: `/${locale}`, label: dict.nav.home },
    { href: `/${locale}/services`, label: dict.nav.services },
    { href: `/${locale}/projects`, label: dict.nav.projects },
    { href: `/${locale}/before-after`, label: dict.nav.beforeAfter },
    { href: `/${locale}/about`, label: dict.nav.about },
    { href: `/${locale}/reviews`, label: dict.nav.reviews },
    { href: `/${locale}/contact`, label: dict.nav.contact },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-neutral-950/98 backdrop-blur-xl flex flex-col justify-between p-6 overflow-y-auto animate-in fade-in duration-200">
      {/* Top Header inside overlay */}
      <div className="flex items-center justify-between border-b border-neutral-800 pb-6">
        <Link href={`/${locale}`} onClick={onClose} className="flex items-center gap-2">
          <span className="text-2xl font-black tracking-tighter text-white">
            SUN <span className="text-[#FCC101]">BLOXX</span>
          </span>
        </Link>
        <div className="flex items-center gap-4">
          <LanguageToggle currentLocale={locale} />
          <button
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-neutral-400 hover:text-white border border-neutral-800 bg-neutral-900"
            aria-label="Close menu"
          >
            ✕
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col gap-6 py-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            className="text-2xl font-bold text-neutral-200 hover:text-[#FCC101] transition-colors tracking-tight"
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* Bottom Action / Contact */}
      <div className="border-t border-neutral-800 pt-6 flex flex-col gap-4">
        <div className="text-sm text-neutral-400 flex flex-col gap-1">
          <span className="text-white font-semibold">{dict.contact.phone}</span>
          <span>{dict.contact.address}</span>
        </div>
        <Button href={`/${locale}/contact`} onClick={onClose} className="w-full">
          {dict.nav.getQuote}
        </Button>
      </div>
    </div>
  );
};
