import type { IndustryItem, IndustrySlug } from "./types";

// DRAFT_COPY — expand full detail in Phase 3
export const industries: IndustryItem[] = [
  {
    slug: "mining",
    code: "IND-01",
    title: "Mining",
    summary: "Crushers, mills, conveyors, and vibrating screens operating under high impact and abrasion.",
    typicalEquipment: ["Jaw & cone crushers", "Ball & SAG mills", "Apron & belt conveyors", "Vibrating screens"],
    typicalParts: [],
    failureModes: [],
    categoriesSupplied: ["castings-forgings", "wear-consumables", "power-transmission", "engineered-fabrications"],
  },
  {
    slug: "construction",
    code: "IND-02",
    title: "Construction",
    summary: "Earthmoving attachments, structural frames, hydraulic cylinders, and heavy pins/bushings.",
    typicalEquipment: ["Earthmoving machines", "Excavator attachments", "Structural frames", "Piling rigs"],
    typicalParts: [],
    failureModes: [],
    categoriesSupplied: ["engineered-fabrications", "hydraulics-pneumatics", "precision-machining", "wear-consumables"],
  },
  {
    slug: "asphalt",
    code: "IND-03",
    title: "Asphalt",
    summary: "Batch and drum plants, rotary dryers, burners, drag-slat conveyors, and baghouse dust systems.",
    typicalEquipment: ["Asphalt plants", "Dryer drums", "Burner assemblies", "Baghouse collectors"],
    typicalParts: [],
    failureModes: [],
    categoriesSupplied: ["engineered-fabrications", "wear-consumables", "power-transmission", "electrical-automation"],
  },
  {
    slug: "concrete",
    code: "IND-04",
    title: "Concrete",
    summary: "Batching plants, twin-shaft mixers, aggregate bins, silos, and screw conveyors.",
    typicalEquipment: ["Batching plants", "Twin-shaft & planetary mixers", "Cement silos", "Screw conveyors"],
    typicalParts: [],
    failureModes: [],
    categoriesSupplied: ["wear-consumables", "castings-forgings", "engineered-fabrications", "hydraulics-pneumatics"],
  },
  {
    slug: "industrial-processing",
    code: "IND-05",
    title: "Industrial Processing",
    summary: "Continuous process machinery, custom skids, bulk material handling, and drive assemblies.",
    typicalEquipment: ["Bulk handling lines", "Process skids", "Rotary feeders", "Drive assemblies"],
    typicalParts: [],
    failureModes: [],
    categoriesSupplied: ["complete-equipment", "precision-machining", "power-transmission", "electrical-automation"],
  },
  {
    slug: "recycling",
    code: "IND-06",
    title: "Recycling",
    summary: "Primary shredders, baling presses, trommel separators, and heavy-duty sorting conveyors.",
    typicalEquipment: ["Shredders & granulators", "Hydraulic balers", "Eddy/trommel separators", "Sorting conveyors"],
    typicalParts: [],
    failureModes: [],
    categoriesSupplied: ["wear-consumables", "hydraulics-pneumatics", "engineered-fabrications", "castings-forgings"],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return industries.find((ind) => ind.slug === (slug as IndustrySlug));
}

