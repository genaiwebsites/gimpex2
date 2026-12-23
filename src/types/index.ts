export type ProductCategory = 
  | 'all'
  | 'wither'
  | 'roll'
  | 'ferment'
  | 'dry'
  | 'sort'
  | 'pack'
  | 'anc';

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  code: string;
  name: string;
  stageName: string;
  categories: ProductCategory[];
  subtitle: string;
  badge: string;
  description: string;
  longDescription?: string;
  specs: ProductSpec[];
  features: string[];
  schematicId: string;
  dimensionText: string;
  highlighted?: boolean;
  /** Real machine photo URL - Unsplash or local /public/images/products/ */
  image?: string;
}

export interface ClientCompany {
  id: string;
  name: string;
  country: string;
  countryCode: 'india' | 'kenya' | 'rwanda' | 'tanzania' | 'uganda' | 'srilanka' | 'vietnam' | 'indonesia' | 'china' | 'other';
  /** ISO 3166-1 alpha-2 code used for flag-cdn.com flags */
  iso2: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export type GalleryCategory =
  | "all"
  | "photos"
  | "awards"
  | "certificates"
  | "client-appreciation";

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, "all">;
  year?: string;
  location?: string;
  width: number;
  height: number;
}
