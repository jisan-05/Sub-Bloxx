import React from 'react';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '../ui/Container';

interface LocationSectionProps {
  locale: Locale;
  dict: Dictionary;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ dict }) => {
  const googleMapsUrl =
    'https://www.google.com/maps/search/?api=1&query=Sun+Bloxx+Khalf+Ibn+Saad+Al+Amal+Riyadh+12643';
  const whatsappUrl =
    'https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20would%20like%20directions%20or%20a%20consultation.';

  return (
    <section className="py-24 bg-neutral-950 border-b border-neutral-800 relative overflow-hidden">
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-1.5 h-1.5 bg-[#FCC101]" />
            {dict.location.badge}
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight mb-4">
            {dict.location.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-300">
            {dict.location.subtitle}
          </p>
        </div>

        {/* Location Info & Map Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Details & Action Buttons (5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-neutral-900 border border-neutral-800 p-8 shadow-2xl">
            <div className="flex flex-col gap-6">
              {/* Address Card */}
              <div className="flex items-start gap-4 p-4 bg-neutral-950 border border-neutral-800/80">
                <div className="w-10 h-10 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FCC101] flex-shrink-0">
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
                    {dict.location.address}
                  </p>
                </div>
              </div>

              {/* Phone Card */}
              <div className="flex items-start gap-4 p-4 bg-neutral-950 border border-neutral-800/80">
                <div className="w-10 h-10 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FCC101] flex-shrink-0">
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
                    className="text-sm font-bold text-[#FCC101] hover:underline dir-ltr inline-block"
                  >
                    {dict.location.phone}
                  </a>
                </div>
              </div>

              {/* Hours Card */}
              <div className="flex items-start gap-4 p-4 bg-neutral-950 border border-neutral-800/80">
                <div className="w-10 h-10 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-[#FCC101] flex-shrink-0">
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
                      {dict.location.hours}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons: Call, WhatsApp, Get Directions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-8 border-t border-neutral-800 mt-6">
              <a
                href="tel:+966581098541"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider bg-neutral-950 text-white border border-neutral-700 hover:border-[#FCC101] hover:text-[#FCC101] transition-colors text-center"
              >
                {dict.location.btnCall}
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider bg-neutral-950 text-white border border-neutral-700 hover:border-green-500 hover:text-green-400 transition-colors text-center"
              >
                {dict.location.btnWhatsApp}
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold uppercase tracking-wider bg-[#FCC101] text-neutral-950 hover:bg-[#E5AF01] transition-colors text-center font-black"
              >
                {dict.location.btnDirections} ↗
              </a>
            </div>
          </div>

          {/* Right Column: Google Maps Embed Frame (7 cols) */}
          <div className="lg:col-span-7 bg-neutral-900 border border-neutral-800 overflow-hidden shadow-2xl relative min-h-[380px]">
            <iframe
              title="Sun Bloxx Studio Location Map"
              src="https://maps.google.com/maps?q=Sun%20Bloxx%20Khalf%20Ibn%20Saad%20Al%20Amal%20Riyadh%2012643&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full min-h-[380px] border-0 grayscale contrast-125 opacity-85 hover:opacity-100 hover:grayscale-0 transition-all duration-500"
              loading="lazy"
            />
            {/* Overlay Banner */}
            <div className="absolute top-4 right-4 bg-neutral-950/90 backdrop-blur-md px-3.5 py-1.5 border border-neutral-800 text-xs font-bold text-[#FCC101] shadow-lg pointer-events-none">
              SUN BLOXX — Al Amal, Riyadh
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
