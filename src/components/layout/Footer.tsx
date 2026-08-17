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
    <footer className="bg-neutral-950 text-neutral-400 border-t border-neutral-800 pt-16 pb-12">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-neutral-900">
          {/* Brand Col */}
          <div className="flex flex-col gap-4">
            <Link href={`/${locale}`} className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#FCC101] flex items-center justify-center font-black text-neutral-950 text-xl tracking-tighter">
                S
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                SUN <span className="text-[#FCC101]">BLOXX</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-neutral-400">
              {dict.footer.tagline}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold bg-neutral-900 text-[#FCC101] border border-neutral-800">
                ★ 4.9 Rating (159+ Google Reviews)
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2">
              {dict.footer.services}
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href={`/${locale}/services/nano-ceramic-tint`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.nanoCeramic}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services/car-window-tint`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.carTint}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services/ppf`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.ppf}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services/car-interior-protection`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.interiorProtection}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services/home-window-film`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.homeFilm}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/services/office-commercial-film`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.officeFilm}
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2">
              {dict.footer.company}
            </h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li>
                <Link href={`/${locale}/about`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.aboutUs}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.ourProjects}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/before-after`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.beforeAfter}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/reviews`} className="hover:text-[#FCC101] transition-colors">
                  {dict.footer.reviews}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-[#FCC101] transition-colors">
                  {dict.contact.title}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white border-b border-neutral-800 pb-2">
              {dict.footer.contact}
            </h4>
            <div className="flex flex-col gap-3 text-sm">
              <div>
                <span className="text-xs text-neutral-500 uppercase block mb-0.5">Studio Location</span>
                <span className="text-neutral-200">{dict.contact.address}</span>
              </div>
              <div>
                <span className="text-xs text-neutral-500 uppercase block mb-0.5">Phone / WhatsApp</span>
                <a href={`tel:${dict.contact.phone}`} className="text-[#FCC101] font-semibold hover:underline dir-ltr inline-block">
                  {dict.contact.phone}
                </a>
              </div>
              <div>
                <span className="text-xs text-neutral-500 uppercase block mb-0.5">{dict.contact.businessHours}</span>
                <span className="text-neutral-300">{dict.contact.openDaily} ({dict.contact.hours})</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} SUN BLOXX. {dict.footer.rights}</p>
          <p>{dict.footer.madeIn} 🇸🇦</p>
        </div>
      </Container>
    </footer>
  );
};
