import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { SectionCut } from "@/components/blueprint/SectionCut";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Logo } from "@/components/ui/Logo";
import { SpecTable } from "@/components/ui/SpecTable";
import { Tabs } from "@/components/ui/Tabs";
import { Tag } from "@/components/ui/Tag";

export const metadata: Metadata = {
  title: "Blueprint Design System (Dev Only)",
  robots: { index: false, follow: false },
};

const tokens = [
  { name: "--ink", value: "#0F2B46", role: "Primary dark canvas", swatch: "bg-ink" },
  { name: "--ink-2", value: "#163652", role: "Dark surface / cards", swatch: "bg-ink-2" },
  { name: "--ink-3", value: "#20435F", role: "Raised surface", swatch: "bg-ink-3" },
  { name: "--paper", value: "#F8F8F5", role: "Drafting paper surface", swatch: "bg-paper" },
  { name: "--paper-ink", value: "#0F2B46", role: "Ink on paper", swatch: "bg-paper-ink" },
  { name: "--accent-paper", value: "#805E25", role: "Brass text on light surfaces", swatch: "bg-accent-paper" },
  { name: "--text", value: "#FBFAF6", role: "Primary text on dark", swatch: "bg-text" },
  { name: "--steel", value: "#C0CED8", role: "Secondary text on dark", swatch: "bg-steel" },
  { name: "--accent", value: "#C8A052", role: "Brass quotation actions", swatch: "bg-accent" },
  { name: "--accent-2", value: "#E2C790", role: "Gold inspection details", swatch: "bg-accent-2" },
];

export default function DesignSystemPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <main id="main-content" className="relative flex-1 bg-ink text-text">
      {/* Dark Drafting Header */}
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative site-width">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <Logo variant="dark" />
            <PartLabel code="SII-DS-001" label="DEV SPECIMEN SHEET" />
          </div>
          <div className="mt-10 max-w-3xl space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent-2">
              Design System · Blueprint v1.0
            </p>
            <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-6xl">
              Precision Blueprint Tokens &amp; UI Primitives
            </h1>
            <p className="max-w-[65ch] text-base text-steel">
              Internal engineering specimen page verifying palette contrast, typography scale,
              drafting grid rules, SmartImage placeholder fallback, and accessible UI controls.
            </p>
          </div>
          <DimensionLine label="1320 MM MAX GRID · 24PX / 120PX" className="mt-10" />
        </div>
      </section>

      {/* Color Tokens */}
      <section className="site-width py-16">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-text">01 · Color Tokens</h2>
          <PartLabel code="PALETTE-AA" />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.map((token) => (
            <Card key={token.name} variant="dark" cornerMarks>
              <div className="flex items-center gap-4">
                <span
                  aria-hidden="true"
                  className={`h-12 w-12 shrink-0 rounded-[2px] border border-line-strong ${token.swatch}`}
                />
                <div className="min-w-0">
                  <p className="font-mono text-xs font-semibold text-accent-2">{token.name}</p>
                  <p className="font-mono text-xs text-text">{token.value}</p>
                  <p className="mt-1 text-xs text-steel">{token.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <SectionCut />

      {/* Typography & Controls on Dark */}
      <section className="site-width py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-text">
              02 · Type Scale &amp; Buttons
            </h2>
            <div className="space-y-3 border-l-2 border-accent pl-4">
              <p className="font-display text-3xl font-bold text-text">
                DM Sans 600/700 — Display Heading
              </p>
              <p className="font-sans text-base text-steel">
                DM Sans 400/500 — Body copy at 1.6 line-height, constrained between 60ch and 75ch for
                technical procurement reading clarity.
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-accent-2">
                System monospace — SII-CF-001 · ASTM A536 · ±0.05 MM
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button variant="primary">Submit RFQ</Button>
              <Button variant="secondary">Explore Categories</Button>
              <Button variant="ghost">Download Spec Sheet</Button>
            </div>

            <div className="flex flex-wrap gap-2 pt-2">
              <Tag variant="dark">Mining</Tag>
              <Tag variant="dark">Construction</Tag>
              <Tag variant="accent">ISO 2768-mK</Tag>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <h2 className="font-display text-2xl font-semibold text-text">
              03 · SpecTable &amp; CornerMarks
            </h2>
            <SpecTable
              caption="Indicative Material Standards — SII-CF"
              columns={["Alloy Family", "Reference Standard", "Typical Application"]}
              rows={[
                {
                  label: "Ductile Iron",
                  spec: "ASTM A536 / EN-GJS",
                  notes: "Housings, hubs, bearing caps",
                },
                {
                  label: "Manganese Steel",
                  spec: "ASTM A128 Grade B2",
                  notes: "Jaw crusher liners & mantles",
                },
                {
                  label: "High-Chrome Iron",
                  spec: "ASTM A532 Class III",
                  notes: "Slurry pump & blow bar wear parts",
                },
              ]}
              footnote="Indicative references. Final specifications confirmed per drawing."
            />
          </div>
        </div>
      </section>

      {/* Drafting Paper Light Surface */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-12">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <Logo variant="paper" />
              <h2 className="mt-4 font-display text-3xl font-bold text-paper-ink">
                04 · Drafting Paper Surface (#F8F8F5)
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button variant="primary" surface="paper">
                Primary on Paper
              </Button>
              <Button variant="secondary" surface="paper">
                Secondary on Paper
              </Button>
              <Button variant="ghost" surface="paper">
                Ghost on Paper
              </Button>
            </div>
          </div>

          <DimensionLine label="PAPER SECTION · AA CONTRAST VERIFIED" variant="paper" />

          {/* SmartImage Placeholder Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <SmartImage
                src="/images/categories/castings-forgings/hero.webp"
                alt="Blueprint placeholder for Castings and Forgings hero"
                width={2400}
                height={1600}
                aspectRatio="3/2"
                partCode="SII-CF-HERO"
                categorySlug="castings-forgings"
                shotBrief="Molten pour / rough castings"
                tone="paper"
                showSectionCut
              />
              <p className="font-mono text-xs text-paper-steel">3:2 Hero Placeholder · Paper Tone</p>
            </div>
            <div className="space-y-2">
              <SmartImage
                src="/images/categories/precision-machining/gallery-1.webp"
                alt="Blueprint placeholder for Precision Machining gallery"
                width={1200}
                height={900}
                aspectRatio="4/3"
                partCode="SII-PM-01"
                categorySlug="precision-machining"
                shotBrief="CNC spindle cutting shaft"
                tone="dark"
              />
              <p className="font-mono text-xs text-paper-steel">4:3 Gallery Placeholder · Dark Tone</p>
            </div>
            <div className="relative rounded-[4px] border border-line-paper bg-paper-2 p-6">
              <CornerMarks tone="paper" size="md" />
              <PartLabel code="SII-EF-003" variant="paper" />
              <h3 className="mt-4 font-display text-xl font-semibold text-paper-ink">
                Card with CornerMarks
              </h3>
              <p className="mt-2 text-sm text-paper-steel">
                Sharp 2px–4px radius, hairline drafting dividers, and restrained visual cues.
              </p>
              <div className="mt-4">
                <Tag variant="paper">Welded Frames</Tag>
              </div>
            </div>
          </div>

          {/* Interactive Tabs + Accordion */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Tabs
              variant="paper"
              ariaLabel="Component discipline tabs"
              tabs={[
                {
                  id: "castings",
                  code: "SII-CF",
                  label: "Castings",
                  content: (
                    <p className="text-sm text-paper-steel">
                      Pattern making, green-sand and shell moulding, heat treatment, NDT, and
                      proof/final CNC machining managed against buyer drawings.
                    </p>
                  ),
                },
                {
                  id: "machining",
                  code: "SII-PM",
                  label: "Machining",
                  content: (
                    <p className="text-sm text-paper-steel">
                      Multi-axis CNC turning, milling, gear hobbing, and CMM dimensional verification
                      to drawing tolerances.
                    </p>
                  ),
                },
              ]}
            />

            <Accordion
              variant="paper"
              items={[
                {
                  code: "Q01",
                  question: "How are engineering drawings protected during quoting?",
                  answer:
                    "Uploaded files are stored in private encrypted storage accessible only to the sourcing team. Mutual NDAs are available prior to file transfer.",
                },
                {
                  code: "Q02",
                  question: "Do material standards on category pages act as final specs?",
                  answer:
                    "No. Published ASTM and EN references are indicative only; final chemical and mechanical requirements are confirmed strictly per your drawing.",
                },
              ]}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
