import React from 'react';
import Image from 'next/image';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface FinalCtaSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const FinalCtaSection: React.FC<FinalCtaSectionProps> = ({ dict }) => {
  const whatsappUrl =
    'https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20am%20ready%20to%20protect%20my%20vehicle%20or%20property.%20Please%20provide%20a%20quote.';

  return (
    <section className="relative py-28 bg-neutral-950 overflow-hidden">
      {/* Background Image with Deep Vignette Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/sun-bloxx-riyadh-final-cta.webp"
          alt="Sun Bloxx Final Protection Studio Call to Action"
          fill
          className="object-cover object-center brightness-75 scale-102"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/85 to-neutral-950/70 rtl:from-neutral-950/70 rtl:to-neutral-950" />
        <div className="absolute inset-0 bg-neutral-950/50 backdrop-blur-[2px]" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl flex flex-col items-start text-start">
          {/* Subtle Brand Accent Bar */}
          <div className="w-12 h-1 bg-[#FCC101] mb-6" />

          {/* Headline */}
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
            {dict.finalCta.title}
          </h2>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-neutral-300 leading-relaxed font-normal max-w-2xl mb-10">
            {dict.finalCta.subtitle}
          </p>

          {/* Dual Action Buttons: Call Now + WhatsApp Us */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
            <a
              href="tel:+966581098541"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-black uppercase tracking-wider text-neutral-950 bg-[#FCC101] hover:bg-[#E5AF01] transition-all duration-200 shadow-xl shadow-[#FCC101]/20 text-center"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
              </svg>
              <span>{dict.finalCta.btnCall}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 text-sm font-bold uppercase tracking-wider text-white bg-neutral-900/90 border border-neutral-700 hover:border-green-500 hover:text-green-400 transition-all duration-200 shadow-xl text-center"
            >
              <svg className="w-4 h-4 fill-current text-green-500" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
              </svg>
              <span>{dict.finalCta.btnWhatsApp}</span>
            </a>
          </div>

          {/* Location quick reminder */}
          <div className="mt-8 pt-6 border-t border-neutral-800/80 text-xs text-neutral-400 font-mono">
            Riyadh Studio • Khalf Ibn Saad, Al Amal • Direct: +966 58 109 8541
          </div>
        </div>
      </Container>
    </section>
  );
};
