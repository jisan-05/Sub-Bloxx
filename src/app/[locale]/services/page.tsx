import Image from 'next/image';
import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { getDictionary } from '@/lib/i18n/getDictionary';
import { serviceDetailsData } from '@/lib/data/serviceDetails';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default async function ServicesOverviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale = resolvedParams.locale as Locale;
  const isAr = locale === 'ar';
  const dict = getDictionary(locale);

  const servicesList = Object.values(serviceDetailsData);

  return (
    <div className="flex flex-col min-h-screen bg-neutral-950 text-neutral-100">
      {/* Hero Header */}
      <section className="relative pt-36 pb-20 bg-neutral-950 border-b border-neutral-800">
        <Container>
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-neutral-900 border border-neutral-800 text-[#FCC101] text-xs font-bold uppercase tracking-widest mb-4">
              <span className="w-1.5 h-1.5 bg-[#FCC101]" />
              {dict.nav.services}
            </div>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight leading-tight mb-6">
              {isAr ? 'خدمات الحماية والعزل الحراري بالرياض' : 'Automotive & Architectural Protection Services'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed font-normal">
              {isAr
                ? 'استكشف حلول التظليل بالنانو سيراميك، أفلام حماية الطلاء PPF، حماية المقصورة الداخلية، وعوازل المباني والمكاتب.'
                : 'Explore our full lineup of nano ceramic window tinting, paint protection film (PPF), interior upholstery care, and architectural glass solutions.'}
            </p>
          </div>
        </Container>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-neutral-950">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, idx) => (
              <div
                key={service.slug}
                className="group flex flex-col bg-neutral-900 border border-neutral-800 hover:border-[#FCC101]/60 transition-all duration-300 overflow-hidden shadow-2xl"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950">
                  <Image
                    src={service.heroImage}
                    alt={isAr ? service.titleAr : service.titleEn}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 rtl:left-auto rtl:right-4 bg-neutral-950/90 text-[#FCC101] text-xs font-mono font-bold px-3 py-1 border border-neutral-800">
                    0{idx + 1}
                  </span>
                </div>

                <div className="p-8 flex flex-col justify-between flex-grow">
                  <div>
                    <span className="text-[11px] font-bold text-[#FCC101] uppercase tracking-wider block mb-2">
                      {isAr ? service.badgeAr : service.badgeEn}
                    </span>
                    <h2 className="text-2xl font-black text-white group-hover:text-[#FCC101] transition-colors mb-3">
                      {isAr ? service.titleAr : service.titleEn}
                    </h2>
                    <p className="text-sm text-neutral-400 leading-relaxed font-normal mb-6">
                      {isAr ? service.subtitleAr : service.subtitleEn}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                    <Link
                      href={`/${locale}/services/${service.slug}`}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white group-hover:text-[#FCC101] transition-colors"
                    >
                      <span>{isAr ? 'عرض تفاصيل الخدمة' : 'Explore Service'}</span>
                      <span>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-neutral-900/80 border-t border-neutral-800">
        <Container className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-6">
            {isAr ? 'احصل على استشارة وسعر مخصص' : 'Need Expert Guidance?'}
          </h2>
          <p className="text-base text-neutral-300 mb-8">
            {isAr
              ? 'تواصل معنا الآن لمساعدتك في اختيار باقة التظليل أو الحماية الأنسب لسيارتك أو مبناك.'
              : 'Our specialists will help you select the ideal tint shade, ceramic grade, or PPF package.'}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href={`/${locale}/contact`}>{dict.nav.getQuote}</Button>
            <a
              href="https://wa.me/966581098541"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-bold uppercase tracking-wider text-white border border-neutral-700 hover:border-green-500 transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
}
