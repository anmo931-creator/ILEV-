export type PageId = 'inici' | 'cataleg' | 'quisom' | 'blog' | 'contacte' | 'tracking';

export type LegalDocId = 'avis-legal' | 'privacitat' | 'cookies';

export type ProductCategory = 'lipstick' | 'lipliner' | 'gloss' | 'set' | 'dual' | 'pouch';

export type FinishType = 'Velours Mat' | 'Satiné Lumineux' | 'Glaze Miroir' | 'Crème Contour';

export interface Shade {
  id: string;
  name: string;
  code: string;
  hex: string;
  finish: FinishType;
  undertone: 'Càlid' | 'Fred' | 'Neutre';
  description: string;
}

export interface KeyActive {
  name: string;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  frenchSubname: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  description: string;
  detailedDescription: string;
  image: string;
  secondaryImage?: string;
  shades: Shade[];
  finish: string;
  benefits: string[];
  keyActives: KeyActive[];
  volume: string;
  rating: number;
  reviewsCount: number;
  tag?: string;
  refillable?: boolean;
}

export interface CartItem {
  id: string;
  product: Product;
  selectedShade: Shade;
  quantity: number;
}

export interface CustomerReview {
  id: string;
  author: string;
  skinTone: string;
  shadeUsed: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verified: boolean;
}

export interface ModelDiversityShowcase {
  id: string;
  modelName: string;
  skinToneLabel: string;
  shadeName: string;
  shadeCode: string;
  shadeHex: string;
  productUsed: string;
  finishDescription: string;
  image: string;
  quote: string;
}

export interface BlogArticle {
  id: string;
  category: { ca: string; en: string; fr: string };
  date: { ca: string; en: string; fr: string };
  readTime: { ca: string; en: string; fr: string };
  author: string;
  authorRole: { ca: string; en: string; fr: string };
  title: { ca: string; en: string; fr: string };
  excerpt: { ca: string; en: string; fr: string };
  image: string;
  content: { ca: string[]; en: string[]; fr: string[] };
}
