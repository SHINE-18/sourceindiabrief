import type { ServiceItem, ServiceSlug } from "./types";

// DRAFT_COPY — expand full detail in Phase 3
export const services: ServiceItem[] = [
  {
    slug: "procurement",
    code: "SRV-01",
    title: "Procurement",
    summary:
      "Drawing-first supplier matching, commercial benchmarking, contract follow-through, and consolidated export dispatch.",
    included: [],
    deliverables: [],
    whoItIsFor: [],
    processSteps: [],
    faqs: [],
  },
  {
    slug: "engineering-support",
    code: "SRV-02",
    title: "Engineering Support",
    summary:
      "DFM review, drawing clean-up, tolerance rationalisation, and material or process guidance before tooling is cut.",
    included: [],
    deliverables: [],
    whoItIsFor: [],
    processSteps: [],
    faqs: [],
  },
  {
    slug: "inspection-quality",
    code: "SRV-03",
    title: "Inspection & Quality",
    summary:
      "On-site supplier audits, first-article checks, in-process witness points, and documented pre-shipment release.",
    included: [],
    deliverables: [],
    whoItIsFor: [],
    processSteps: [],
    faqs: [],
  },
  {
    slug: "supplier-development",
    code: "SRV-04",
    title: "Supplier Development",
    summary:
      "Structured vendor qualification, corrective-action coaching, and recurring delivery/quality scorecards.",
    included: [],
    deliverables: [],
    whoItIsFor: [],
    processSteps: [],
    faqs: [],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((svc) => svc.slug === (slug as ServiceSlug));
}

