import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  Cpu,
  Flame,
  HardHat,
  Layers,
  Lock,
  Pickaxe,
  Recycle,
  ShieldCheck,
} from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { SectionCut } from "@/components/blueprint/SectionCut";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import { HeroBlueprintDrawing } from "@/components/features/HeroBlueprintDrawing";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { siteConfig } from "@/content/site-config";
import type { IndustrySlug } from "@/content/types";
import { getAllInsights } from "@/lib/insights";

const industryIcons: Record<IndustrySlug, typeof Pickaxe> = {
  mining: Pickaxe,
  construction: HardHat,
  asphalt: Flame,
  concrete: Layers,
  "industrial-processing": Cog,
  recycling: Recycle,
};

const howItWorksSummary = [
  {
    code: "STEP 01",
    title: "Submit drawing",
    detail:
      "Share CAD, PDF drawings, material grade, annual volume, and destination requirements under strict confidentiality.",
  },
  {
    code: "STEP 02",
    title: "Feasibility & supplier match",
    detail:
      "We verify process route, foundry or CNC capacity, and shortlist qualified Indian plants aligned to your tolerances.",
  },
  {
    code: "STEP 03",
    title: "Quote, samples, production",
    detail:
      "Line-item quotation with tooling clarity, followed by first-article samples and documented production batch runs.",
  },
  {
    code: "STEP 04",
    title: "Inspection & shipping",
    detail:
      "Dimensional, NDT, and material certs verified pre-shipment before seaworthy crating and export documentation.",
  },
];

// DRAFT_COPY — verified non-numeric points
const whyIndiaHighlights = [
  {
    code: "IND-CAP",
    title: "Depth across foundry & machining clusters",
    description:
      "Specialised regional ecosystems for ferrous castings, closed-die forgings, heavy plate fabrication, and multi-axis CNC finishing.",
  },
  {
    code: "IND-ENG",
    title: "Build-to-print engineering capability",
    description:
      "Export-oriented plants familiar with ASTM, EN, DIN, and ISO drawing conventions, metallurgical testing, and CMM inspection.",
  },
  {
    code: "IND-RISK",
    title: "Managed risk on the ground",
    description:
      "Direct plant audits, clear escalation lines, milestone witness checks, and IP-controlled drawing distribution solve remote sourcing gaps.",
  },
];

export default function HomePage() {
  const { trust, fallbackProcessClaims } = siteConfig;
  const trustStats = [
    trust.yearsExperience ? { label: "Years Experience", value: trust.yearsExperience } : null,
    trust.qualifiedSuppliers
      ? { label: "Qualified Plants", value: trust.qualifiedSuppliers }
      : null,
    trust.countriesServed ? { label: "Export Markets", value: trust.countriesServed } : null,
    ...trust.certifications.map((cert) => ({ label: "Compliance", value: cert })),
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  const publishedInsights = getAllInsights(false).slice(0, 3);

  return (
    <main id="main-content" className="flex-1">
      {/* 1. HERO */}
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24 lg:py-28">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7">
              <PartLabel code="SII-RFQ-DESK" label="DRAWING-TO-DOCK SOURCING" />
              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-text sm:text-5xl lg:text-6xl">
                Engineered components from India. Sourced, inspected, shipped.
              </h1>
              <p className="max-w-[62ch] text-base leading-relaxed text-steel sm:text-lg">
                We connect mining, construction, asphalt, concrete and processing businesses with
                qualified Indian manufacturers, and manage quality from drawing to dock.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <ButtonLink href="/submit-rfq" variant="primary" size="lg">
                  Submit RFQ
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </ButtonLink>
                <ButtonLink href="/what-we-source" variant="secondary" size="lg">
                  Explore What We Source
                </ButtonLink>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 font-mono text-xs text-steel">
                <span className="inline-flex items-center gap-1.5">
                  <Lock aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                  NDA available before upload
                </span>
                <span>STEP / IGES / DWG / PDF</span>
                <span>No minimum catalogue lock-in</span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <HeroBlueprintDrawing />
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP */}
      <section
        aria-label="Core sourcing safeguards"
        className="border-b border-line bg-ink-2/90 py-5"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          {trustStats.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
              {trustStats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-l-2 border-accent pl-3"
                >
                  <p className="font-display text-xl font-bold text-text">{stat.value}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-steel">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {fallbackProcessClaims.map((claim, idx) => (
                <li
                  key={claim}
                  className="flex items-center gap-3 rounded-[2px] border border-line bg-ink/70 px-3.5 py-2.5"
                >
                  <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
                  <div className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.12em] text-accent-2">
                      PROC-0{idx + 1}
                    </span>
                    <span className="block text-sm font-medium text-text">{claim}</span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* 3. WHAT WE SOURCE (8 CATEGORIES) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <PartLabel code="INDEX-08" label="COMPONENT FAMILIES" />
            <h2 className="font-display text-3xl font-bold text-text sm:text-4xl">
              What We Source
            </h2>
            <p className="max-w-[62ch] text-sm text-steel sm:text-base">
              Build-to-drawing parts and modular sub-assemblies across eight heavy-engineering
              manufacturing disciplines.
            </p>
          </div>
          <ButtonLink href="/what-we-source" variant="secondary" size="md">
            View full index
          </ButtonLink>
        </div>

        <DimensionLine label="08 QUALIFIED MANUFACTURING FAMILIES" className="my-8" />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => (
            <article
              key={cat.slug}
              className="group relative flex flex-col rounded-[4px] border border-line bg-ink-2 transition-colors hover:border-accent-2/60"
            >
              <div className="p-3 pb-0">
                <SmartImage
                  src={cat.images.hero.src}
                  alt={cat.images.hero.alt}
                  width={cat.images.hero.width}
                  height={cat.images.hero.height}
                  aspectRatio="3/2"
                  partCode={cat.code}
                  categorySlug={cat.slug}
                  shotBrief={cat.images.hero.shotBrief}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent-2">{cat.code}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-steel">
                    {cat.applications.length} sectors
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-semibold text-text">
                  <Link
                    href={`/what-we-source/${cat.slug}`}
                    className="hover:text-accent transition-colors"
                  >
                    {cat.title}
                  </Link>
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-steel line-clamp-3">
                  {cat.summary}
                </p>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-line pt-4">
                  <Link
                    href={`/what-we-source/${cat.slug}`}
                    className="inline-flex min-h-9 items-center gap-1 font-mono text-xs uppercase tracking-[0.06em] text-accent-2 hover:text-accent"
                  >
                    <span>Explore</span>
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Link>

                  <AddToRfqButton
                    id={`cat-${cat.slug}`}
                    type="category"
                    label={cat.title}
                    categorySlug={cat.slug}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. HOW IT WORKS — DRAFTING PAPER LIGHT SECTION */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-24">
        <BlueprintGrid variant="paper" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-3">
              <PartLabel code="WORKFLOW-04" label="FROM DRAWING TO DOCK" variant="paper" />
              <h2 className="font-display text-3xl font-bold text-paper-ink sm:text-4xl">
                How It Works
              </h2>
              <p className="max-w-[62ch] text-sm text-paper-steel sm:text-base">
                Every enquiry follows a gated technical and inspection workflow before production
                release or sea dispatch.
              </p>
            </div>
            <ButtonLink href="/how-we-work" variant="secondary" surface="paper">
              Full 9-step process
            </ButtonLink>
          </div>

          <DimensionLine
            label="GATED ENGINEERING & QUALITY FLOW"
            variant="paper"
            className="my-8"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {howItWorksSummary.map((step, index) => (
              <div
                key={step.code}
                className="relative flex flex-col rounded-[4px] border border-line-paper bg-paper-2/85 p-6"
              >
                <CornerMarks tone="paper" size="sm" />
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-accent-paper">
                    {step.code}
                  </span>
                  {index < howItWorksSummary.length - 1 ? (
                    <ArrowRight aria-hidden="true" className="hidden lg:block h-4 w-4 text-paper-steel" />
                  ) : (
                    <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-accent-2-paper" />
                  )}
                </div>
                <h3 className="mt-4 font-display text-xl font-semibold text-paper-ink">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-steel">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INDUSTRIES STRIP */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <PartLabel code="SECTORS-06" label="OPERATING ENVIRONMENTS" />
            <h2 className="font-display text-3xl font-bold text-text sm:text-4xl">
              Industries We Supply
            </h2>
          </div>
          <Link
            href="/industries"
            className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-accent-2 hover:text-accent"
          >
            <span>Explore all industries</span>
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((ind) => {
            const Icon = industryIcons[ind.slug];
            return (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group flex items-start gap-4 rounded-[4px] border border-line bg-ink-2 p-5 transition-colors hover:border-accent-2/60 hover:bg-ink-3/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-line-strong bg-ink text-accent">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-text group-hover:text-accent">
                      {ind.title}
                    </h3>
                    <span className="font-mono text-[11px] text-accent-2">{ind.code}</span>
                  </div>
                  <p className="mt-1.5 text-sm text-steel">{ind.summary}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <SectionCut />

      {/* 6. MACHINE ANATOMY EXPLORER TEASER (Phase 6 interactive slot) */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
        <Card variant="raised" cornerMarks className="overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <PartLabel code="SYSTEM-MAP" label="MACHINE ANATOMY EXPLORER" variant="accent" />
              <h2 className="font-display text-2xl font-bold text-text sm:text-3xl">
                Trace complete machine assemblies down to individual sourced components
              </h2>
              <p className="max-w-[62ch] text-sm leading-relaxed text-steel sm:text-base">
                From manganese jaw plates and eccentric shafts on primary crushers to idlers,
                gearboxes, and MCC panels on conveyor lines — map sub-assemblies directly to the
                Indian manufacturing disciplines that produce them.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <ButtonLink href="/industries/mining" variant="secondary" size="md">
                  Mining Equipment Scope
                </ButtonLink>
                <ButtonLink href="/submit-rfq" variant="primary" size="md">
                  Quote Multi-Part Assembly
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-[4px] border border-line-strong bg-ink p-5 space-y-3">
                <div className="flex items-center justify-between border-b border-line pb-2.5 font-mono text-[11px] text-accent-2">
                  <span>JAW CRUSHER &amp; CONVEYOR SUB-SYSTEMS</span>
                  <Cpu aria-hidden="true" className="h-4 w-4 text-accent" />
                </div>
                <ul className="space-y-2 text-xs font-mono">
                  <li className="flex items-center justify-between border-b border-line/60 pb-1.5">
                    <span className="text-text">01 · Jaw Plates &amp; Chute Liners</span>
                    <span className="text-accent">SII-WC / SII-CF</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-line/60 pb-1.5">
                    <span className="text-text">02 · Eccentric Shaft &amp; Idler Rollers</span>
                    <span className="text-accent-2">SII-PM</span>
                  </li>
                  <li className="flex items-center justify-between border-b border-line/60 pb-1.5">
                    <span className="text-text">03 · Main Frame &amp; Support Gantry</span>
                    <span className="text-accent-2">SII-EF</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span className="text-text">04 · Gearbox, Hydraulic Take-Up &amp; MCC</span>
                    <span className="text-accent-2">SII-PT / HP / EA</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* 7. WHY INDIA HIGHLIGHTS */}
      <section className="border-t border-line bg-ink-2/60 py-16 md:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <PartLabel code="WHY-INDIA" label="SOURCING ADVANTAGE & RISK CONTROL" />
              <h2 className="font-display text-3xl font-bold text-text sm:text-4xl">
                Why source industrial parts from India
              </h2>
            </div>
            <Link
              href="/why-india"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-accent-2 hover:text-accent"
            >
              <span>Read regional breakdown &amp; risk controls</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {whyIndiaHighlights.map((item) => (
              <Card key={item.code} variant="dark" cornerMarks>
                <span className="font-mono text-xs text-accent-2">{item.code}</span>
                <h3 className="mt-3 font-display text-xl font-semibold text-text">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-steel">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 8. LATEST INSIGHTS (hidden automatically if 0 published posts) */}
      {publishedInsights.length > 0 ? (
        <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="space-y-2">
              <PartLabel code="INSIGHTS" label="ENGINEERING & SOURCING BRIEFS" />
              <h2 className="font-display text-3xl font-bold text-text sm:text-4xl">
                Latest Insights
              </h2>
            </div>
            <Link
              href="/insights"
              className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.08em] text-accent-2 hover:text-accent"
            >
              <span>View all articles</span>
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {publishedInsights.map((post) => (
              <Card key={post.slug} variant="dark" cornerMarks hoverable>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-2">
                  {post.category} · {post.readingTimeMinutes} min read
                </span>
                <h3 className="mt-2 font-display text-lg font-semibold text-text">
                  <Link href={`/insights/${post.slug}`} className="hover:text-accent">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-steel">{post.excerpt}</p>
              </Card>
            ))}
          </div>
        </section>
      ) : null}

      {/* 9. FINAL CTA BAND */}
      <section className="relative overflow-hidden border-t border-line-strong bg-ink py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-8 rounded-[4px] border border-line-strong bg-ink-2/95 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div className="space-y-3">
              <PartLabel code="CONFIDENTIAL-RFQ" label="ENCRYPTED FILE INTAKE" variant="accent" />
              <h2 className="font-display text-3xl font-bold text-text sm:text-4xl">
                Have a drawing? Send it in confidence.
              </h2>
              <p className="max-w-[58ch] text-sm text-steel sm:text-base">
                Attach STEP, IGES, DWG, DXF, or PDF engineering drawings. Files remain stored in a
                private vault and an NDA can be requested before sharing specifications.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <ButtonLink href="/submit-rfq" variant="primary" size="lg">
                Submit RFQ
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/confidentiality" variant="ghost" size="lg">
                Confidentiality Terms
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
