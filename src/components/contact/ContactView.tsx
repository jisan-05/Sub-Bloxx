'use client';

import React from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '@/components/ui/Container';

interface ContactViewProps {
  locale: Locale;
  dict: Dictionary;
}

export const ContactView: React.FC<ContactViewProps> = ({ locale, dict }) => {
  const isAr = locale === 'ar';
  const googleMapsUrl = 'https://maps.app.goo.gl/NgvyTy5t1ub75oo3A';
  const whatsappUrl = 'https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20would%20like%20a%20free%20quote.';

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      {/* 1. HERO HEADER */}
      <section className="relative pt-36 pb-20 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.contact.title}
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isAr ? 'تواصل معنا في استوديو صن بلوكس بالرياض' : 'Get in Touch with Sun Bloxx Studio'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 font-normal leading-relaxed">
              {isAr
                ? 'جاهز لحماية سيارتك أو مساحتك؟ تواصل معنا اليوم عبر الهاتف أو الواتساب للحصول على عرض سعر مخصص أو زيارة موقعنا بالرياض.'
                : 'Ready to protect your vehicle or architectural glass? Contact our team directly via Phone or WhatsApp for pricing, expert recommendations, or studio visits.'}
            </p>
          </div>
        </Container>
      </section>

      {/* 2. HIGH-CONVERSION CONTACT & LOCATION CARDS */}
      <section className="py-20 bg-neutral-950">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Left Column: Direct Contact Info & Action Buttons (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-900 border border-neutral-800 p-8 sm:p-10 shadow-2xl">
              <div className="flex flex-col gap-6">
                <h2 className="text-2xl font-black text-white tracking-tight mb-2">
                  {isAr ? 'بيانات التواصل المباشر' : 'Direct Contact Details'}
                </h2>

                {/* Phone Card */}
                <div className="flex items-start gap-4 p-5 bg-neutral-950 border border-neutral-800">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FCC101] flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 uppercase font-mono tracking-wider block mb-1">
                      {dict.location.phoneTitle}
                    </span>
                    <a
                      href="tel:+966581098541"
                      className="text-base font-black text-[#FCC101] hover:underline dir-ltr inline-block"
                    >
                      +966 58 109 8541
                    </a>
                  </div>
                </div>

                {/* Address Card */}
                <div className="flex items-start gap-4 p-5 bg-neutral-950 border border-neutral-800">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FCC101] flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 uppercase font-mono tracking-wider block mb-1">
                      {dict.location.addressTitle}
                    </span>
                    <p className="text-sm font-bold text-white leading-snug">
                      {dict.contact.address}
                    </p>
                  </div>
                </div>

                {/* Operating Hours Card */}
                <div className="flex items-start gap-4 p-5 bg-neutral-950 border border-neutral-800">
                  <div className="w-10 h-10 bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FCC101] flex-shrink-0">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <span className="text-xs text-neutral-400 uppercase font-mono tracking-wider block mb-1">
                      {dict.location.hoursTitle}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-sm font-bold text-white">
                        {dict.contact.openDaily} ({dict.contact.hours})
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Call Now, WhatsApp, Get Directions */}
              <div className="flex flex-col gap-3 pt-8 border-t border-neutral-800 mt-8">
                <a
                  href="tel:+966581098541"
                  className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 text-sm font-black uppercase tracking-wider bg-[#FCC101] text-neutral-950 hover:bg-[#E5AF01] transition-colors text-center shadow-lg"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" />
                  </svg>
                  <span>{dict.location.btnCall}</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 text-sm font-bold uppercase tracking-wider bg-neutral-950 text-white border border-neutral-700 hover:border-green-500 hover:text-green-400 transition-colors text-center shadow-lg"
                >
                  <svg className="w-4 h-4 fill-current text-green-500" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z" />
                  </svg>
                  <span>{dict.location.btnWhatsApp}</span>
                </a>

                <a
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-4 px-6 text-sm font-bold uppercase tracking-wider bg-neutral-950 text-neutral-200 border border-neutral-800 hover:border-white transition-colors text-center"
                >
                  <span>{dict.location.btnDirections}</span>
                  <span>↗</span>
                </a>
              </div>
            </div>

            {/* Right Column: Google Maps Embed (7 cols) */}
            <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 overflow-hidden shadow-2xl relative min-h-[450px]">
              <iframe
                title="Sun Bloxx Studio Location Map"
                src="https://maps.google.com/maps?q=Sun%20Bloxx%20Khalf%20Ibn%20Saad%20Al%20Amal%20Riyadh%2012643&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full min-h-[450px] border-0 grayscale contrast-125 opacity-90 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 rtl:right-auto rtl:left-4 bg-neutral-950/90 backdrop-blur-md px-4 py-2 border border-neutral-800 text-xs font-bold text-[#FCC101] shadow-lg pointer-events-none">
                SUN BLOXX — Al Amal, Riyadh
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
};
