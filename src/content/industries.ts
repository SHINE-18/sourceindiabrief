import type { IndustryItem, IndustrySlug } from "./types";

/**
 * Full 6-industry sector directory (DRAFT_COPY, no client names or unverified claims).
 */
export const industries: IndustryItem[] = [
  {
    slug: "mining",
    code: "IND-01",
    title: "Mining",
    summary:
      "Crushers, mills, conveyors, and vibrating screens operating under high impact and abrasion.",
    typicalEquipment: [
      "Primary & secondary jaw, cone, and impact crushers",
      "Ball, SAG, and rod grinding mills",
      "Heavy apron feeders and overland belt conveyors",
      "Inclined and horizontal vibrating screens",
    ],
    typicalParts: [
      "Manganese steel jaw plates, concaves, mantles & blow bars",
      "High-chrome slurry pump housings, impellers & mill liners",
      "Eccentric crusher shafts, bearing housings & flywheels",
      "Conveyor head/tail pulleys, idler rollers & belt scrapers",
      "Vibrating screen side plates, cross-beams & welded frames",
    ],
    failureModes: [
      "Rapid liner thinning or spalling from mismatch between impact energy and alloy grade",
      "Bearing housing bore ovality or shaft fatigue under shock loading",
      "Premature weld cracking on vibrating screen frames lacking stress relief",
      "Fines carryback and chute hang-up requiring better scraper & liner profiles",
    ],
    categoriesSupplied: [
      "castings-forgings",
      "wear-consumables",
      "power-transmission",
      "precision-machining",
      "engineered-fabrications",
    ],
  },
  {
    slug: "construction",
    code: "IND-02",
    title: "Construction",
    summary:
      "Earthmoving attachments, structural frames, hydraulic cylinders, and heavy pins/bushings.",
    typicalEquipment: [
      "Excavator buckets, rippers & quick-coupler attachments",
      "Road compactors, pavers & motor graders",
      "Tower crane structural sections & outrigger beams",
      "Foundation piling rigs & mobile screening units",
    ],
    typicalParts: [
      "Welded hydraulic lift, tilt & bucket cylinders",
      "Induction-hardened pivot pins, sleeves & bronze bushings",
      "Heavy structural booms, dipper arms & chassis frames",
      "Cast tooth adapters, cutting edges & AR wear shrouds",
      "Hydraulic manifold blocks & hose assemblies",
    ],
    failureModes: [
      "Rod seal weeping and chrome pitting in high-dust site environments",
      "Pin-and-boss seizing from inadequate hardness depth or lubrication grooves",
      "Structural fatigue cracking at high-stress gusset weld toes",
      "Accelerated cutting-edge wear in abrasive quarry or demolition work",
    ],
    categoriesSupplied: [
      "engineered-fabrications",
      "hydraulics-pneumatics",
      "precision-machining",
      "wear-consumables",
      "castings-forgings",
    ],
  },
  {
    slug: "asphalt",
    code: "IND-03",
    title: "Asphalt",
    summary:
      "Batch and drum plants, rotary dryers, burners, drag-slat conveyors, and baghouse dust systems.",
    typicalEquipment: [
      "Continuous drum & batch-mix asphalt plants",
      "Rotary aggregate dryer drums & trunnion drives",
      "Hot-mix drag-slat conveyors & storage silos",
      "Baghouse dust collectors & pugmill mixers",
    ],
    typicalParts: [
      "Ni-hard / high-chrome pugmill paddle tips & mixer arms",
      "Dryer drum tyres, trunnion rollers & girth gears",
      "Drag-slat chains, sprockets & abrasion-resistant trough liners",
      "Fabricated baghouse housings, hoppers & ductwork",
      "MCC & PLC burner/batching control panels",
    ],
    failureModes: [
      "Thermal distortion and uneven wear on pugmill blades and dryer flights",
      "Chain elongation and sprocket hooking in hot-mix drag conveyors",
      "Trunnion roller spalling from mismatched alloy hardness vs drum tyre",
      "Dust ingress in field junction boxes and motor control cabinets",
    ],
    categoriesSupplied: [
      "engineered-fabrications",
      "wear-consumables",
      "power-transmission",
      "electrical-automation",
      "castings-forgings",
    ],
  },
  {
    slug: "concrete",
    code: "IND-04",
    title: "Concrete",
    summary:
      "Batching plants, twin-shaft mixers, aggregate bins, silos, and screw conveyors.",
    typicalEquipment: [
      "Stationary & mobile concrete batching plants",
      "Twin-shaft, planetary & pan concrete mixers",
      "Cement silos, weigh hoppers & screw augers",
      "Precast mould tables & concrete pump units",
    ],
    typicalParts: [
      "High-chrome & polyurethane mixer liner plates, scrapers & paddles",
      "Twin-shaft mixer gearboxes, couplings & synchronising gears",
      "Pneumatic & hydraulic discharge gate actuators",
      "Fabricated aggregate weigh bins, skip hoists & support gantries",
      "Automated batching control cabinets & load-cell harnesses",
    ],
    failureModes: [
      "Severe sliding abrasion on mixer floor plates from sharp silica aggregates",
      "Shaft seal contamination from cement slurry ingress",
      "Pneumatic gate cylinder sticking under dry powder build-up",
      "Aggregate bin bridging where UHMWPE liners are omitted",
    ],
    categoriesSupplied: [
      "wear-consumables",
      "castings-forgings",
      "engineered-fabrications",
      "hydraulics-pneumatics",
      "electrical-automation",
    ],
  },
  {
    slug: "industrial-processing",
    code: "IND-05",
    title: "Industrial Processing",
    summary:
      "Continuous process machinery, custom skids, bulk material handling, and drive assemblies.",
    typicalEquipment: [
      "Bulk solids feeders, rotary airlocks & screw conveyors",
      "Modular chemical, mineral & water-treatment skids",
      "Industrial mixers, dryers & heat-transfer assemblies",
      "Automated packaging & material-transfer lines",
    ],
    typicalParts: [
      "CNC-machined stainless steel shafts, rotors & valve housings",
      "Build-to-print process skids & stainless structural frames",
      "Custom helical gears, couplings & enclosed drive assemblies",
      "Hydraulic & pneumatic actuation power packs",
      "FAT-tested PLC/HMI control cabinets & field harnesses",
    ],
    failureModes: [
      "Seal face wear or shaft run-out vibration in continuous-duty rotaries",
      "Intergranular weld corrosion when stainless pickling/passivation is skipped",
      "Misaligned skid flanges delaying on-site modular bolt-up",
      "Undocumented panel wiring changes slowing plant commissioning",
    ],
    categoriesSupplied: [
      "complete-equipment",
      "precision-machining",
      "power-transmission",
      "electrical-automation",
      "engineered-fabrications",
    ],
  },
  {
    slug: "recycling",
    code: "IND-06",
    title: "Recycling",
    summary:
      "Primary shredders, baling presses, trommel separators, and heavy-duty sorting conveyors.",
    typicalEquipment: [
      "Twin-shaft & single-shaft industrial shredders",
      "High-pressure horizontal & vertical hydraulic balers",
      "Rotary trommel screens & eddy-current separators",
      "Heavy sorting & transfer conveyor lines",
    ],
    typicalParts: [
      "Alloy steel shredder rotor shafts, cutter discs & anvil knives",
      "High-tonnage hydraulic baler main & ejector cylinders",
      "Abrasion-resistant hopper walls, trommel shells & wear strips",
      "Heavy planetary/gear drives, sprockets & shock couplings",
      "MCC & safety-interlocked control panels",
    ],
    failureModes: [
      "Knife chipping or premature edge rounding on tramp-metal loads",
      "Hydraulic cylinder fatigue under repetitive high-pressure baling cycles",
      "Conveyor belt mistracking and tear damage from unguarded skirt zones",
      "Rotor keyway/spline fretting under high torque reversals",
    ],
    categoriesSupplied: [
      "wear-consumables",
      "hydraulics-pneumatics",
      "engineered-fabrications",
      "castings-forgings",
      "power-transmission",
    ],
  },
];

export function getIndustryBySlug(slug: string): IndustryItem | undefined {
  return industries.find((ind) => ind.slug === (slug as IndustrySlug));
}
