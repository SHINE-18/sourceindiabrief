export type CategorySlug =
  | "castings-forgings"
  | "precision-machining"
  | "engineered-fabrications"
  | "hydraulics-pneumatics"
  | "power-transmission"
  | "wear-consumables"
  | "electrical-automation"
  | "complete-equipment";

export type IndustrySlug =
  | "mining"
  | "construction"
  | "asphalt"
  | "concrete"
  | "industrial-processing"
  | "recycling";

export type ServiceSlug =
  | "procurement"
  | "engineering-support"
  | "inspection-quality"
  | "supplier-development";

export interface ImageAsset {
  src: string;
  alt: string;
  shotBrief: string;
  width: number;
  height: number;
  aspectRatio?: "3/2" | "4/3" | "16/9" | "1/1";
  partCode?: string;
}

export interface MaterialSpec {
  name: string;
  standardRef: string;
  notes?: string;
}

export interface CategoryFaq {
  question: string;
  answer: string;
}

export interface CapabilityRange {
  weightRange: string | null;
  sizeEnvelope: string | null;
  toleranceRange: string | null;
}

export interface WearGuideItem {
  wearType: string;
  recommendedMaterial: string;
  typicalUse: string;
}

export interface CategoryItem {
  slug: CategorySlug;
  code: string;
  title: string;
  summary: string;
  quotationInputs?: string;
  subProducts: string[];
  processes: string[];
  materials: MaterialSpec[];
  applications: IndustrySlug[];
  inspection: string[];
  capabilityRange: CapabilityRange | null;
  leadTime: string | null;
  moq: string | null;
  images: {
    hero: ImageAsset;
    detail: { title: string; note: string; position: string };
    gallery: ImageAsset[];
  };
  faqs: CategoryFaq[];
  related: CategorySlug[];
  technicalNotes?: string[];
  wearGuide?: WearGuideItem[];
}

export interface ServiceItem {
  slug: ServiceSlug;
  code: string;
  title: string;
  summary: string;
  included: string[];
  deliverables: string[];
  whoItIsFor: string[];
  processSteps: { step: string; detail: string }[];
  faqs: CategoryFaq[];
}

export interface IndustryItem {
  slug: IndustrySlug;
  code: string;
  title: string;
  summary: string;
  typicalEquipment: string[];
  typicalParts: string[];
  failureModes: string[];
  categoriesSupplied: CategorySlug[];
}

export interface ProcessStage {
  stepNumber: string;
  title: string;
  summary: string;
  deliverable: string;
}

export type InsightCategory = "Technical" | "Sourcing Guides" | "Market Intelligence";

export interface InsightFrontmatter {
  title: string;
  slug: string;
  category: InsightCategory;
  excerpt: string;
  date: string;
  author: string;
  status: "draft" | "published";
  tags: string[];
}

export interface InsightPost extends InsightFrontmatter {
  readingTimeMinutes: number;
  content: string;
}

export interface BasketItem {
  id: string;
  type: "category" | "part";
  label: string;
  categorySlug: CategorySlug;
}

export interface SiteConfig {
  siteName: string;
  tagline: string;
  domain: string;
  contact: {
    email: string | null;
    phone: string | null;
    whatsapp: string | null;
    address: string | null;
    calendarUrl: string | null;
  };
  trust: {
    yearsExperience: string | null;
    qualifiedSuppliers: string | null;
    countriesServed: string | null;
    certifications: string[];
  };
  social: {
    linkedin: string | null;
  };
  rfqSlaText: string | null;
  fallbackProcessClaims: string[];
}

