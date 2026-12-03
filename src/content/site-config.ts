import type { SiteConfig } from "./types";

/**
 * Global site configuration.
 * All unverified commercial facts, contact channels, and metrics remain `null` / `[]`
 * (TODO_CONFIRM) and are hidden or replaced by non-numeric process claims until verified.
 */
export const siteConfig: SiteConfig = {
  siteName: "SourceInIndia",
  tagline: "Engineered components from India. Sourced, inspected, shipped.",
  domain: "https://sourceinindia.com",
  contact: {
    email: "hello@sourceinindia.com",
    phone: null, // TODO_CONFIRM
    whatsapp: null, // TODO_CONFIRM
    address: null, // TODO_CONFIRM
    calendarUrl: null, // TODO_CONFIRM
  },
  trust: {
    yearsExperience: null, // TODO_CONFIRM
    qualifiedSuppliers: null, // TODO_CONFIRM
    countriesServed: null, // TODO_CONFIRM
    certifications: [], // TODO_CONFIRM
  },
  social: {
    linkedin: null, // TODO_CONFIRM
  },
  rfqSlaText: null, // TODO_CONFIRM (e.g. "Response within 2 business days")
  fallbackProcessClaims: [
    "Drawing-first quoting",
    "Supplier audit & qualification",
    "Pre-shipment inspection",
    "Confidential by default",
  ],
};

export interface NavLinkItem {
  label: string;
  href: string;
  hasMegaMenu?: "what-we-source" | "services" | "industries";
  isCta?: boolean;
}

export const primaryNavItems: NavLinkItem[] = [
  { label: "What We Source", href: "/what-we-source", hasMegaMenu: "what-we-source" },
  { label: "Services", href: "/services", hasMegaMenu: "services" },
  { label: "Industries", href: "/industries", hasMegaMenu: "industries" },
  { label: "Why India", href: "/why-india" },
  { label: "How We Work", href: "/how-we-work" },
  { label: "Insights", href: "/insights" },
  { label: "Submit RFQ", href: "/submit-rfq", isCta: true },
];

