export type ServiceCategory =
  | 'Todos'
  | 'Reparación'
  | 'Equipos'
  | 'Empresas'
  | 'Redes y seguridad'
  | 'Datos y nube';

export type AudienceType = 'Particular' | 'Empresa' | 'Ambos';

export interface ServiceItem {
  id: string;
  updatedAt: string;
  number: string;
  title: string;
  seoTitle: string;
  category: Exclude<ServiceCategory, 'Todos'>;
  audience: AudienceType;
  shortDescription: string;
  fullDescription: string;
  priceLabel: string;
  priceNote: string;
  turnaround: string;
  warranty: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  includes: string[];
  idealFor: string;
  relatedArticleSlugs?: string[];
  commonCases?: string[];
  process?: {
    title: string;
    text: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

export type BlogTopic =
  | 'Todos'
  | 'Windows'
  | 'Hardware'
  | 'Redes Wi-Fi'
  | 'Seguridad'
  | 'Mantenimiento';

export interface BlogSection {
  heading: string;
  paragraphs: string[];
  steps?: string[];
  command?: {
    label: string;
    code: string;
  };
}

export interface BlogArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  topic: Exclude<BlogTopic, 'Todos'>;
  publishedDate: string;
  isoDate: string;
  updatedAt: string;
  readingMinutes: number;
  author: string;
  authorRole: string;
  excerpt: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  difficulty: 'Básico' | 'Intermedio' | 'Avanzado';
  sections: BlogSection[];
  summaryTip: string;
  relatedServiceId: string;
  relatedZoneSlugs: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  audience?: AudienceType;
}

export type ZoneRegion =
  | 'Sierra Noroeste · A-6'
  | 'Sierra Norte · M-607 / A-1'
  | 'Madrid capital · zona norte / A-6';

export interface ZoneNeed {
  text: string;
  serviceId?: string;
}

export interface ServiceZone {
  slug: string;
  updatedAt: string;
  name: string;
  region: ZoneRegion;
  postalCodes: string;
  travelNote: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  localContext: string;
  accessRoute: string;
  responseEstimate: string;
  homeTip: string;
  businessTip: string;
  commonNeeds: ZoneNeed[];
  localFaq: {
    question: string;
    answer: string;
  }[];
  includedTowns: string[];
  nearbyZoneSlugs: string[];
  relatedArticleSlugs: string[];
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'about' }
  | { page: 'particulares' }
  | { page: 'empresas' }
  | { page: 'services' }
  | { page: 'service'; slug: string }
  | { page: 'zones' }
  | { page: 'zone'; slug: string }
  | { page: 'blog' }
  | { page: 'article'; slug: string }
  | { page: 'contacto' }
  | { page: 'soporteRemoto' }
  | { page: 'legal'; topic: 'aviso' | 'privacidad' }
  | { page: 'notFound' };
