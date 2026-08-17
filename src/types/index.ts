export interface ServiceItem {
  slug: string;
  category: 'automotive' | 'residential' | 'commercial';
  heroImage: string;
  detailImage: string;
  iconName?: string;
  features: string[];
}

export type ProjectFilterCategory = 'all' | 'automotive' | 'ppf' | 'tint' | 'home' | 'office';

export interface ProjectItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: 'automotive' | 'residential' | 'commercial';
  filterCategory: 'automotive' | 'ppf' | 'tint' | 'home' | 'office';
  tagEn: string;
  tagAr: string;
  image: string;
  serviceSlug: string;
}

export interface BeforeAfterItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: 'car-tint' | 'ppf' | 'home-film';
  beforeImage: string;
  afterImage: string;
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
}
