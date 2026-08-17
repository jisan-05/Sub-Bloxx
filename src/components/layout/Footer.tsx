import React from 'react';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface FooterProps {
  locale: Locale;
  dict: Dictionary;
}

export const Footer: React.FC<FooterProps> = ({ locale, dict }) => {
  return (
    <footer className="bg-[#080808] text-neutral-500 border-t border-neutral-800/60">
      {/* Top strip */}
      <div className="border-b border-neutral-800/60">
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between py-6 gap-4">
            <Link href={`/${locale}`} className="flex items-center gap-3 group">
              <div className="w-7 h-7 bg-[#FCC101] flex items-center justify-center font-black text-neutral-950 text-base tracking-tighter flex-shrink-0">
                S
              </div>
              <span className="text-xl font-black tracking-tighter text-white">
                SUN <span className="text-[#FCC101]">BLOXX</span>
              </span>
            </Link>
            <div className="flex items-center gap-6 text-[11px] uppercase tracking-widest text-neutral-600">
              <span className="flex items-center gap-2 text-neutral-500">
                <span className="text-[#FCC101]">★</span> 4.9 · 160+ Google Reviews
              </span>
              <span className="hidden sm:block">·</span>
              <a href="tel:+966581098541" className="text-neutral-500 hover:text-white transition-colors">
                +966 58 109 8541
              </a>
            </div>
          </div>
        </Container>
      </div>

      {/* Main grid */}
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 py-14 border-b border-neutral-800/40">

          {/* Services */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 mb-5">
              {dict.footer.services}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: `/services/nano-ceramic-tint`, label: dict.footer.nanoCeramic },
                { href: `/services/car-window-tint`, label: dict.footer.carTint },
                { href: `/services/ppf`, label: dict.footer.ppf },
                { href: `/services/car-interior-protection`, label: dict.footer.interiorProtection },
                { href: `/services/home-window-film`, label: dict.footer.homeFilm },
                { href: `/services/office-commercial-film`, label: dict.footer.officeFilm },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="text-sm text-neutral-500 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 mb-5">
              {dict.footer.company}
            </h4>
            <ul className="flex flex-col gap-3">
              {[
                { href: `/about`, label: dict.footer.aboutUs },
                { href: `/projects`, label: dict.footer.ourProjects },
                { href: `/before-after`, label: dict.footer.beforeAfter },
                { href: `/reviews`, label: dict.footer.reviews },
                { href: `/contact`, label: dict.contact.title },
              ].map((item) => (
                <li key={item.href}>
                  <Link
                    href={`/${locale}${item.href}`}
                    className="text-sm text-neutral-500 hover:text-white transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-[11px] font-bold uppercase tracking-[0.18em] text-neutral-400 mb-5">
              {dict.footer.contact}
            </h4>
            <div className="flex flex-col gap-4 text-sm">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-neutral-600 block mb-1">Location</span>
                <span className="text-neutral-400 leading-snug">{dict.contact.address}</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-widest text-neutral-600 block mb-1">Phone</span>
                <a href="tel:+966581098541" className="text-[#FCC101] hover:underline font-semibold">
                  {dict.contact.phone}
                </a>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-widest text-neutral-600 block mb-1">Hours</span>
                <span className="text-neutral-400">{dict.contact.hours}</span>
              </div>
              {/* WhatsApp CTA */}
              <a
                href="https://wa.me/966581098541"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-neutral-300 border border-neutral-800 hover:border-[#FCC101] hover:text-[#FCC101] transition-colors px-4 py-2.5 w-fit mt-1"
              >
                <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                </svg>
                WhatsApp
              </a>
            </div>
          </div>

        </div>
      </Container>

      {/* Bottom bar */}
      <Container>
        <div className="flex flex-col sm:flex-row items-center justify-between py-5 gap-3 text-[11px] uppercase tracking-widest text-neutral-700">
          <p>© {new Date().getFullYear()} SUN BLOXX · {dict.footer.rights}</p>
          <p>{dict.footer.madeIn} 🇸🇦</p>
        </div>
      </Container>
    </footer>
  );
};
