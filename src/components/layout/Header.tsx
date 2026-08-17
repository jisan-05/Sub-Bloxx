'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { LanguageToggle } from './LanguageToggle';
import { MobileNav } from './MobileNav';
import { cn } from '@/lib/utils';

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

export const Header: React.FC<HeaderProps> = ({ locale, dict }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          isScrolled
            ? 'bg-neutral-950/90 backdrop-blur-md py-4 border-b border-neutral-800/80 shadow-2xl'
            : 'bg-gradient-to-b from-neutral-950/80 to-transparent py-6'
        )}
      >
        <Container className="flex items-center justify-between">
          {/* Logo */}
          <Link href={`/${locale}`} className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#FCC101] flex items-center justify-center font-black text-neutral-950 text-xl tracking-tighter">
              S
            </div>
            <span className="text-xl sm:text-2xl font-black tracking-tighter text-white group-hover:text-[#FCC101] transition-colors">
              SUN <span className="text-[#FCC101]">BLOXX</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'text-sm font-semibold uppercase tracking-wider transition-colors relative py-1',
                    isActive
                      ? 'text-[#FCC101]'
                      : 'text-neutral-300 hover:text-white'
                  )}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#FCC101]"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Header Controls (Language & CTA) */}
          <div className="hidden lg:flex items-center gap-4">
            <LanguageToggle currentLocale={locale} />
            <Button href={`/${locale}/contact`} size="sm">
              {dict.nav.getQuote}
            </Button>
          </div>

          {/* Mobile Menu Hamburger Button */}
          <div className="flex items-center gap-3 lg:hidden">
            <LanguageToggle currentLocale={locale} />
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 text-neutral-200 hover:text-white border border-neutral-800 bg-neutral-900/80 focus:outline-none"
              aria-label="Open navigation menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span className="w-full h-0.5 bg-current"></span>
                <span className="w-full h-0.5 bg-current"></span>
                <span className="w-full h-0.5 bg-current"></span>
              </div>
            </button>
          </div>
        </Container>
      </header>

      {/* Mobile Navigation Drawer */}
      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        locale={locale}
        dict={dict}
      />
    </>
  );
};
