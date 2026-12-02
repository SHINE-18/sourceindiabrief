import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { DynamicClusterMap } from "@/components/features/DynamicFeatures";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Why India — Clusters & Risk Control",
  description:
    "Why industrial buyers source castings, CNC parts, and assemblies from India—and how SourceInIndia manages quality, logistics, and IP risks.",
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

export default function WhyIndiaPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-16 md:py-24">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-7">
            <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.12] tracking-[-0.025em] text-paper-ink sm:text-5xl">
              Why India works for engineered sourcing—when managed honestly
            </h1>
            <p className="max-w-[55ch] text-base leading-relaxed text-paper-steel sm:text-lg">
              India offers deep foundry, forging, fabrication, and CNC capacity for low-to-medium
              volume industrial components. Capturing that value requires active engineering control
              over the risks buyers worry about most.
            </p>
          </div>
          <figure className="lg:col-span-5 space-y-2">
            <div
              className="relative aspect-[16/9] overflow-hidden rounded-[4px] border border-line-paper bg-paper"
              data-protected-image={IMAGE_PROTECTION_ENABLED ? "true" : undefined}
            >
              <Image
                src="/images/operations/plant.webp"
                alt="Industrial manufacturing and assembly bay inside a qualified Indian partner facility"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              {IMAGE_PROTECTION_ENABLED ? (
                <span className="image-watermark-layer" aria-hidden="true">
                  <span className="image-watermark-badge">{IMAGE_WATERMARK_TEXT}</span>
                </span>
              ) : null}
            </div>
            <figcaption className="flex justify-between font-mono text-[11px] uppercase tracking-[0.08em] text-paper-steel">
              <span>Export-ready assembly &amp; machine bay</span>
              <span className="text-accent-paper">AUDITED FLOOR</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Core Advantages */}
      <section className="site-width py-16 md:py-20">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {advantages.map((adv) => (
            <Card key={adv.code} variant="paper" cornerMarks className="p-7">
              <span className="font-mono text-xs text-accent-paper">{adv.code}</span>
              <h2 className="mt-2 font-display text-xl font-bold text-paper-ink">{adv.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-paper-steel">{adv.detail}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Honest Risks & Mitigations (Drafting Paper) */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-8">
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

      {/* Interactive India Cluster Map */}
      <section className="site-width py-16 md:py-20 space-y-8">
        <DynamicClusterMap />

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-line-paper bg-paper p-7">
          <div>
            <h2 className="font-display text-xl font-bold text-paper-ink">
              Want a feasibility &amp; cluster match for your parts?
            </h2>
            <p className="mt-1 text-sm text-paper-steel">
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
