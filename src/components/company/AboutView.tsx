'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { Dictionary } from '@/lib/i18n/getDictionary';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { TrustBar } from '@/components/sections/TrustBar';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { LocationSection } from '@/components/sections/LocationSection';

interface AboutViewProps {
  locale: Locale;
  dict: Dictionary;
}

export const AboutView: React.FC<AboutViewProps> = ({ locale, dict }) => {
  const isAr = locale === 'ar';

  const pillars = [
    {
      number: '01',
      titleEn: 'Professional Workmanship',
      titleAr: 'إتقان واحترافية في العمل',
      descEn: 'Every vehicle and glass panel is treated with attention to detail, clean edge alignment, and dust contamination control.',
      descAr: 'نهتم بأدق التفاصيل في كل سيارة ولوح زجاجي مع حواف مخفية وبيئة عمل نظيفة خالية من الشوائب.'
    },
    {
      number: '02',
      titleEn: 'Real Project Capabilities',
      titleAr: 'خبرة عملية ومشاريع واقعية',
      descEn: 'Extensive experience covering automotive window tinting, full body PPF, private residential villas, and corporate office glass in Riyadh.',
      descAr: 'خبرة شاملة في تظليل السيارات، أفلام حماية PPF، الفلل السكنية الخاصة، وزجاج الشركات والمكاتب بالرياض.'
    },
    {
      number: '03',
      titleEn: 'Automotive + Residential + Commercial',
      titleAr: 'حلول متكاملة للسيارات والمباني',
      descEn: 'Comprehensive protection and solar control capabilities under one roof — from car paint protection film to commercial facade tinting.',
      descAr: 'كافة حلول الحماية والعزل الحراري تحت سقف واحد — من أفلام حماية الطلاء للسيارات إلى عوازل المباني والشركات.'
    },
    {
      number: '04',
      titleEn: 'Riyadh Climate Focus',
      titleAr: 'خبرة متخصصة بأجواء ومناخ الرياض',
      descEn: 'We understand intense local sun exposure and summer heat, installing materials engineered to perform reliably in Saudi Arabia.',
      descAr: 'فهم عميق لقوة الشمس والحرارة في المملكة، واختيار الخامات التي أثبتت كفاءتها وعزلها الحراري الشديد.'
    },
    {
      number: '05',
      titleEn: 'Transparent Customer Consultation',
      titleAr: 'خدمة عملاء راقية واستشارة صادقة',
      descEn: 'Honest evaluations, transparent pricing, punctuality, and a clean studio welcoming space in Al Amal, Riyadh.',
      descAr: 'نقدم استشارات شفافة وأسعاراً واضحة ومواعيد دقيقة واستقبالاً مريحاً في استوديو الرياض.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      {/* 1. HERO HEADER */}
      <section className="relative pt-36 pb-20 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.nav.about}
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isAr ? 'عن استوديو صن بلوكس بالرياض' : 'About Sun Bloxx Protection Studio'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              {isAr
                ? 'استوديو متخصص في الرياض يقدم أفضل حلول تظليل النانو سيراميك، أفلام حماية الطلاء PPF، تنجيد المقصورة الداخلية، وعوازل المباني والمكاتب.'
                : 'A dedicated Riyadh protection studio built around genuine materials, professional craftsmanship, clean installation practices, and honest client service.'}
            </p>
          </div>
        </Container>
      </section>

      {/* 2. STATS TRUST BAR */}
      <TrustBar locale={locale} dict={dict} />

      {/* 3. COMPANY POSITIONING & STORY */}
      <section className="py-24 bg-neutral-900/50 border-b border-neutral-800">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Story Text */}
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-[2px] bg-[#FCC101]" />
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                  {isAr ? 'قصة صن بلوكس ورؤيتنا' : 'Our Studio Story'}
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-6">
                {isAr
                  ? 'خبرة متخصصة وحلول حماية مصممة لمناخ الرياض'
                  : 'Specialized Protection Solutions Engineered for Riyadh'}
              </h2>
              <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-6 font-normal">
                {isAr
                  ? 'في ظل درجات الحرارة المرتفعة وأشعة الشمس القوية في الرياض، يتطلب الحفاظ على برودة السيارات والمباني وتوفير الخصوصية حماية فائقة الخامات والدقة. نركز في صن بلوكس على اختيار أفلام التظليل وحماية الطلاء الممتازة وتركيبها بأعلى معايير الإتقان.'
                  : 'Operating in Riyadh means addressing intense solar radiation and severe summer heat. Sun Bloxx specializes in automotive nano ceramic window tinting, paint protection film (PPF), car interior upholstery care, and architectural glass solutions engineered for durable performance.'}
              </p>
              <p className="text-sm sm:text-base text-neutral-400 leading-relaxed mb-8 font-normal">
                {isAr
                  ? 'سواء كنت ترغب في عزل حرارة مقصورة سيارتك، أو حماية الطلاء الخارجي بفيلم PPF الشفاف، أو خفض حرارة الصالة في فيلتك، يقدم استوديونا في حي العمل بالرياض حلولاً احترافية وموثوقة.'
                  : 'Whether you require solar heat control for your personal vehicle, full front PPF coverage, or energy-conscious window film for your villa or corporate suite, Sun Bloxx provides honest consultations and studio-level precision.'}
              </p>

              {/* Service Capabilities Quick Tags */}
              <div className="flex flex-wrap gap-2.5">
                {[
                  isAr ? 'تظليل نانو سيراميك' : 'Nano Ceramic Tint',
                  isAr ? 'أفلام حماية PPF' : 'Paint Protection Film (PPF)',
                  isAr ? 'تظليل زجاج السيارات' : 'Car Window Tinting',
                  isAr ? 'تنجيد ومقصورة داخلية' : 'Car Interior & Upholstery',
                  isAr ? 'عوازل المنازل والفلل' : 'Home Window Film',
                  isAr ? 'عوازل زجاج المكاتب' : 'Office & Commercial Film',
                ].map((tag, idx) => (
                  <span
                    key={idx}
                    className="bg-neutral-950 text-neutral-200 border border-neutral-800 text-xs font-semibold px-3 py-1.5"
                  >
                    ✓ {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Studio Imagery */}
            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="relative aspect-[16/10] border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl">
                <Image
                  src="/images/sun-bloxx-riyadh-premium-workshop.webp"
                  alt="Sun Bloxx Controlled Protection Studio Riyadh"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 text-xs font-bold text-white bg-neutral-950/90 px-3 py-1 border border-neutral-800">
                  {isAr ? 'استوديو منظم ومجهز' : 'Clean Studio Environment'}
                </span>
              </div>

              <div className="relative aspect-[16/9] border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl">
                <Image
                  src="/images/sun-bloxx-riyadh-technician-car-protection.webp"
                  alt="Precision Technical Fitting at Sun Bloxx"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 text-xs font-bold text-[#FCC101] bg-neutral-950/90 px-3 py-1 border border-neutral-800">
                  {isAr ? 'فنيون متخصصون ومتحمسون' : 'Professional Workmanship'}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. CORE PILLARS SECTION */}
      <section className="py-24 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl mb-16">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-[2px] bg-[#FCC101]" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-[#FCC101]">
                {isAr ? 'معايير الجودة' : 'The Sun Bloxx Standard'}
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              {isAr ? 'لماذا تختار صن بلوكس بالرياض' : 'Core Principles of Our Service'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((item, idx) => (
              <div
                key={idx}
                className="p-8 bg-neutral-900/60 border border-neutral-800/90 hover:border-[#FCC101]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 bg-neutral-950 border border-neutral-800 font-mono font-bold text-xs text-[#FCC101] flex items-center justify-center mb-6">
                    {item.number}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 tracking-tight">
                    {isAr ? item.titleAr : item.titleEn}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed font-normal">
                    {isAr ? item.descAr : item.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. PROCESS SECTION */}
      <ProcessSection locale={locale} dict={dict} />

      {/* 6. LOCATION SECTION */}
      <LocationSection locale={locale} dict={dict} />

      {/* 7. FINAL CTA */}
      <section className="py-20 bg-neutral-900/80 border-t border-neutral-800">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6">
            {isAr ? 'تفضل بزيارتنا أو اطلب عرض سعر' : 'Visit Our Riyadh Studio or Get a Quote'}
          </h2>
          <p className="text-base text-neutral-300 mb-8 font-normal">
            {isAr
              ? 'تواصل مع فريقنا اليوم لمناقشة احتياجات سيارتك أو عقارك والحصول على استشارة سريعة.'
              : 'Reach out to our specialists today for custom pricing, guidance, or direct studio booking.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={`/${locale}/contact`}>{dict.nav.getQuote}</Button>
            <a
              href="https://wa.me/966581098541?text=Hello%20Sun%20Bloxx%2C%20I%20would%20like%20information%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-green-500 transition-colors"
            >
              WhatsApp Us
            </a>
            <a
              href="tel:+966581098541"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-[#FCC101] border border-neutral-800 hover:border-[#FCC101] transition-colors"
            >
              Call +966 58 109 8541
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
};
