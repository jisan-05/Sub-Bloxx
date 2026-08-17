import { ServiceItem } from '@/types';

export const servicesData: ServiceItem[] = [
  {
    slug: 'nano-ceramic-tint',
    category: 'automotive',
    heroImage: '/images/sun-bloxx-riyadh-nano-ceramic-window-tint.webp',
    detailImage: '/images/sun-bloxx-riyadh-nano-ceramic-installation.webp',
    features: ['uvBlock', 'heatRejection', 'signalClear', 'clarity']
  },
  {
    slug: 'car-window-tint',
    category: 'automotive',
    heroImage: '/images/sun-bloxx-service-automotive.webp',
    detailImage: '/images/sun-bloxx-riyadh-technician-car-protection.webp',
    features: ['privacy', 'heatControl', 'style', 'glareReduction']
  },
  {
    slug: 'ppf',
    category: 'automotive',
    heroImage: '/images/sun-bloxx-riyadh-ppf-installation.webp',
    detailImage: '/images/sun-bloxx-riyadh-ppf-finished-car.webp',
    features: ['selfHealing', 'scratchProtection', 'highGloss', 'uvShield']
  },
  {
    slug: 'car-interior-protection',
    category: 'automotive',
    heroImage: '/images/sun-bloxx-riyadh-car-interior-protection.webp',
    detailImage: '/images/sun-bloxx-riyadh-premium-workshop.webp',
    features: ['leatherShield', 'stainResistance', 'uvPreservation', 'upholsteryCare']
  },
  {
    slug: 'home-window-film',
    category: 'residential',
    heroImage: '/images/sun-bloxx-riyadh-home-window-film.webp',
    detailImage: '/images/sun-bloxx-riyadh-residential-solar-film.webp',
    features: ['energyEfficiency', 'interiorPreservation', 'glareControl', 'privacy']
  },
  {
    slug: 'office-commercial-film',
    category: 'commercial',
    heroImage: '/images/sun-bloxx-riyadh-commercial-glass-film.webp',
    detailImage: '/images/sun-bloxx-riyadh-office-window-film.webp',
    features: ['solarControl', 'architecturalBeauty', 'hvacSavings', 'employeeComfort']
  }
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
