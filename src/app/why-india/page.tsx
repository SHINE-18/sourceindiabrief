import type { Metadata } from "next";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Why India — Industrial Clusters, Engineering & Risk Control",
  description:
    "Why overseas industrial buyers source castings, CNC parts, and assemblies from India—and how SourceInIndia manages quality, communication, logistics, and IP risks.",
};

// DRAFT_COPY — no unverified statistics; indicative clusters marked TODO_CONFIRM
const advantages = [
  {
    code: "ADV-01",
    title: "Manufacturing depth across specialised clusters",
    detail:
      "Indian industrial regions have evolved around deep trade specialisations—foundry clusters for SG/grey iron and alloy steel, forging hubs, multi-axis CNC precision zones, and heavy structural fabrication yards with export track records.",
  },
  {
    code: "ADV-02",
    title: "Engineering talent fluent in international standards",
    detail:
      "Qualified mechanical engineers, metallurgists, and welding coordinators work routinely with ASTM, EN, DIN, BS, and ISO tolerances, supported by spectrometer, CMM, ultrasonic, and tensile testing labs.",
  },
  {
    code: "ADV-03",
    title: "Total landed cost competitiveness",
    detail:
      "Competitive machining hours, skilled fabrication labour, and domestic alloy availability allow realistic cost reductions on medium-to-heavy engineered components without sacrificing metallurgy.",
  },
  {
    code: "ADV-04",
    title: "Containerised & break-bulk export infrastructure",
    detail:
      "Direct sea connections from major west and south coast container ports (Mundra, Nhava Sheva, Chennai, Tuticorin) serve Australia, North America, Europe, the Middle East, Africa, and LATAM.",
  },
];

const riskControls = [
  {
    risk: "Quality & Metallurgical Variance",
    reality:
      "Unmonitored shops can relax heat-treatment soak times, omit NDT checks, or allow gauge drift between initial samples and volume batches.",
    mitigation:
      "Written quality plans before PO release, first-article verification, heat-batch EN 10204 3.1 cert checks, and physical pre-shipment inspection before freight booking.",
  },
  {
    risk: "Communication & Drawing Interpretation",
    reality:
      "Ambiguous tolerances, unstated surface finishes, or delayed shop-floor query resolution lead to mismatched mating fits.",
    mitigation:
      "Drawing audit at intake, bilingual engineering coordination on the ground, weekly milestone WIP updates, and clear sign-off logs before tooling begins.",
  },
  {
    risk: "Logistics & Port Delay",
    reality:
      "Poor moisture protection, weak timber bracing, or fragmented factory dispatches create transit corrosion and demurrage charges.",
    mitigation:
      "VCI oil/barrier export packing specs, container-load inspection, consolidated factory staging, and clean Incoterm documentation.",
  },
  {
    risk: "IP & Drawing Confidentiality",
    reality:
      "Broadcasting drawings indiscriminately across unvetted brokers weakens specification control.",
    mitigation:
      "Private encrypted file intake, need-to-quote release strictly to audited plants, watermarked revision tracking, and NDA execution on request.",
  },
];

// TODO_CONFIRM: verify against final supplier network before publishing live cluster claims
const indicativeClusters = [
  { region: "Rajkot & Gujarat Belt", focus: "Investment & sand castings, CNC turning, hydraulic fittings" },
  { region: "Pune & Western Corridor", focus: "Precision machining, automotive/heavy drivetrain gears, hydraulics" },
  { region: "Kolhapur Foundry Cluster", focus: "Grey iron, ductile (SG) iron & cast steel housings" },
  { region: "Coimbatore Industrial Hub", focus: "Alloy castings, pump housings, precision engineering & patterns" },
  { region: "Ludhiana Forging & Machining", focus: "Closed/open-die forgings, shafts, fasteners & agricultural/earthmoving hardware" },
  { region: "Jamshedpur & Eastern Heavy Belt", focus: "Heavy structural fabrications, steel plant & mining weldments" },
];

export default function WhyIndiaPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <PartLabel code="WHY-INDIA" label="CAPABILITY & RISK BRIEF" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Why India works for engineered sourcing—when managed honestly
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            India offers deep foundry, forging, fabrication, and CNC capacity for low-to-medium
            volume industrial components. Capturing that value requires active engineering control
            over the risks buyers worry about most.
          </p>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {advantages.map((adv) => (
            <Card key={adv.code} variant="dark" cornerMarks className="p-7">
              <span className="font-mono text-xs text-accent-2">{adv.code}</span>
              <h2 className="mt-2 font-display text-xl font-bold text-text">{adv.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-steel">{adv.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Honest Risks & Mitigations (Drafting Paper) */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-8">
          <div className="space-y-2">
            <PartLabel code="RISK-CONTROL" label="HONEST RISKS & MITIGATIONS" variant="paper" />
            <h2 className="font-display text-3xl font-bold text-paper-ink">
              What can go wrong—and how we control it
            </h2>
          </div>

          <DimensionLine label="ACTIVE SOURCING SAFEGUARDS" variant="paper" />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {riskControls.map((item) => (
              <div
                key={item.risk}
                className="rounded-[4px] border border-line-paper bg-paper-2 p-6 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 text-accent-paper shrink-0" />
                  <h3 className="font-display text-lg font-bold text-paper-ink">{item.risk}</h3>
                </div>
                <p className="text-sm text-paper-steel">
                  <strong className="text-paper-ink">Risk:</strong> {item.reality}
                </p>
                <p className="border-l-2 border-accent-2-paper pl-3 text-sm text-paper-ink">
                  <strong className="font-mono text-xs uppercase text-accent-2-paper">
                    Control:
                  </strong>{" "}
                  {item.mitigation}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Indicative Manufacturing Clusters (Phase 6 interactive ClusterMap embeds here) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20 space-y-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <PartLabel code="CLUSTERS" label="INDICATIVE MANUFACTURING REGIONS" />
            <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
              Regional Industrial Clusters
            </h2>
          </div>
          <span className="font-mono text-xs text-steel">
            Indicative manufacturing regions · Interactive map arriving in Phase 6
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {indicativeClusters.map((cluster) => (
            <Card key={cluster.region} variant="dark" className="p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent-2">
                <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>{cluster.region}</span>
              </div>
              <p className="mt-2 text-sm text-steel">{cluster.focus}</p>
            </Card>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-line-strong bg-ink-2 p-7">
          <div>
            <h2 className="font-display text-xl font-bold text-text">
              Want a feasibility &amp; cluster match for your parts?
            </h2>
            <p className="mt-1 text-sm text-steel">
              Submit your drawing pack and target destination for a structured sourcing review.
            </p>
          </div>
          <ButtonLink href="/submit-rfq" variant="primary" size="lg">
            Submit RFQ
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ButtonLink>
        </div>
      </section>
    </main>
  );
}
