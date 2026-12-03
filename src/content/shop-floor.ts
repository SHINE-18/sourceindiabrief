import type { CategorySlug } from "./types";

interface ShopFloorOperation {
  code: string;
  title: string;
  process: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  categorySlug: CategorySlug;
  routeChecks: string[];
}

export const shopFloorOperations: ShopFloorOperation[] = [
  {
    code: "OPS-01 · CASTING & FORGING",
    process: "Casting",
    title: "Foundry & Pour Control",
    subtitle: "Green sand · Resin no-bake · Shell mould · Closed-die forging",
    imageSrc: "/images/operations/foundry.webp",
    imageAlt: "Molten metal pouring from a ladle into a foundry mould",
    summary:
      "Metallurgy controlled per melt ladle across grey iron, SG ductile iron, high-chrome iron, and manganese or alloy steel.",
    categorySlug: "castings-forgings",
    routeChecks: [
      "Pattern & gating allowance sign-off before first pour",
      "Spectrometer (OES) heat-batch chemistry & EN 10204 3.1 certs",
      "Normalising, quench/temper verify + UT / MPI non-destructive checks",
    ],
  },
  {
    code: "OPS-02 · PRECISION MACHINING",
    process: "Machining",
    title: "CNC Turning, Milling & Bores",
    subtitle: "Multi-axis centres · Deep-hole drilling · Cylindrical grinding",
    imageSrc: "/images/operations/machining.webp",
    imageAlt: "A cutting tool finishing a stepped steel shaft",
    summary:
      "Tight-tolerance bar stock, forged blanks, and proof-machined castings inspected against your GD&T datums before shipment.",
    categorySlug: "precision-machining",
    routeChecks: [
      "First-Article Inspection (FAI) across critical GD&T callouts",
      "CMM concentricity, true-position, and Ra surface finish readings",
      "Go/no-go spline, thread & bearing-journal verification",
    ],
  },
  {
    code: "OPS-03 · FABRICATION & SKIDS",
    process: "Fabrication",
    title: "Heavy Weldments & Frames",
    subtitle: "CNC plate profiling · Qualified welds · Post-weld line boring",
    imageSrc: "/images/operations/welding.webp",
    imageAlt: "A welder joining a steel frame on a fabrication table",
    summary:
      "Structural frames, conveyor trusses, chutes, and modular skids built to WPS procedures with stress relief and export coating.",
    categorySlug: "engineered-fabrications",
    routeChecks: [
      "Qualified WPS / welder records and weld NDT (DPT / MPI / UT)",
      "Vibratory or furnace stress relief prior to datum line-boring",
      "Sa 2.5 abrasive blast prep and wet-film / DFT paint audit",
    ],
  },
];
