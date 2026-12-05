export interface VillaUnit {
  id: string;
  name: string;
  tagline: string;
  description: string;
  bedrooms: number;
  bathrooms: number;
  maxGuests: number;
  areaM2: number;
  poolSize: string;
  pricePerNightIdr: number;
  pricePerNightUsd: number;
  featuredImage: string;
  images: string[];
  features: string[];
  featuresEn?: string[];
  agodaDeepLink?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  titleEn?: string;
  category: 'pool' | 'bedroom' | 'living' | 'bathroom' | 'sunset' | 'dining';
  categoryLabel: string;
  categoryLabelEn?: string;
  imageUrl: string;
  caption: string;
  captionEn?: string;
  featured?: boolean;
}

export interface Amenity {
  id: string;
  title: string;
  titleEn?: string;
  description: string;
  descriptionEn?: string;
  iconName: string;
  highlight?: boolean;
}

export interface NearbyAttraction {
  id: string;
  name: string;
  category: string;
  categoryEn?: string;
  driveTime: string;
  driveTimeEn?: string;
  distance: string;
  description: string;
}

export interface GuestReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  date: string;
  dateEn?: string;
  source: 'Agoda' | 'Google' | 'Direct Guest';
  title: string;
  titleEn?: string;
  comment: string;
  commentEn?: string;
  verified: boolean;
}
