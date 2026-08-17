export interface ServiceItem {
  slug: string;
  category: 'automotive' | 'residential' | 'commercial';
  heroImage: string;
  detailImage: string;
  iconName?: string;
  features: string[];
}

export type ProjectFilterCategory = 'all' | 'automotive' | 'tint' | 'ppf' | 'interior' | 'home' | 'office';

export interface ProjectItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: 'automotive' | 'residential' | 'commercial';
  filterCategory: ProjectFilterCategory;
  tagEn: string;
  tagAr: string;
  image: string;
  serviceSlug: string;
  descEn: string;
  descAr: string;
}

export interface BeforeAfterItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: 'car-tint' | 'ppf' | 'home-film';
  beforeImage: string;
  afterImage: string;
  descEn?: string;
  descAr?: string;
  specs?: string[];
}

export interface ReviewItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  highlightEn: string;
  highlightAr: string;
  commentEn: string;
  commentAr: string;
  vehicleOrProperty?: string;
  verified?: boolean;
  theme?: 'tint' | 'ppf' | 'interior' | 'service' | 'home';
}

export interface ServiceBenefit {
  titleEn: string;
  titleAr: string;
  descEn: string;
  descAr: string;
}

export interface ServiceFaq {
  qEn: string;
  qAr: string;
  aEn: string;
  aAr: string;
}

export interface ServiceDetail {
  slug: string;
  category: 'automotive' | 'residential' | 'commercial';
  badgeEn: string;
  badgeAr: string;
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  heroImage: string;
  introTitleEn: string;
  introTitleAr: string;
  introDescEn: string;
  introDescAr: string;
  highlightsEn: string[];
  highlightsAr: string[];
  benefits: ServiceBenefit[];
  showcaseImages: {
    src: string;
    captionEn: string;
    captionAr: string;
  }[];
  processSteps: {
    number: string;
    titleEn: string;
    titleAr: string;
    descEn: string;
    descAr: string;
  }[];
  beforeAfter?: {
    beforeImage: string;
    afterImage: string;
    beforeLabelEn: string;
    beforeLabelAr: string;
    afterLabelEn: string;
    afterLabelAr: string;
  };
  warrantyNoteEn?: string;
  warrantyNoteAr?: string;
  faqs: ServiceFaq[];
  relatedFilterCategory: ProjectFilterCategory;
}
