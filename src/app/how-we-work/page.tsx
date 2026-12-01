import type { Metadata } from "next";
import { ArrowRight, Clock, Download } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { hasPublicDownload } from "@/lib/media";

export const metadata: Metadata = {
  title: "How We Work — 9-Step Sourcing & 5-Gate Qualification",
  description:
    "Our 9-step drawing-to-dock workflow, 5-gate Indian supplier qualification funnel, inspection milestones, and weekly buyer communication cadence.",
};

// DRAFT_COPY
const workflowSteps = [
  {
    code: "01",
    title: "RFQ & Drawing Intake",
    detail:
      "Receive controlled 2D/3D CAD files, material grades, quantities, and destination requirements under confidential vault storage (or prior NDA).",
  },
  {
    code: "02",
    title: "Engineering & Process Feasibility",
    detail:
      "Verify tolerances, pattern allowances, alloy specs, and manufacturability. Raise clarifying questions early before suppliers estimate.",
  },
  {
    code: "03",
    title: "Qualified Supplier Shortlist",
    detail:
      "Route drawings strictly on a need-to-quote basis to audited plants matched by part envelope, metallurgy, and export capability.",
  },
  {
    code: "04",
    title: "Commercial & Tooling Quotation",
    detail:
      "Deliver clear pricing separating piece cost, pattern/die tooling, NDT/testing fees, and target Incoterms (FOB / CIF / DDP).",
  },
  {
    code: "05",
    title: "Sample / First-Article Inspection (FAI)",
    detail:
      "Produce and measure initial off-tool samples. Full dimensional, hardness, and chemistry reports require buyer sign-off prior to volume run.",
  },
  {
    code: "06",
    title: "Scheduled Batch Production",
    detail:
      "Monitor melt logs, machining milestones, and sub-tier processes (heat treat, plating, coating) with weekly WIP progress updates.",
  },
  {
    code: "07",
    title: "Pre-Shipment Inspection",
    detail:
      "Perform physical dimensional checks, visual/coating audits, NDT verification, and photographic packing inspection before release.",
  },
  {
    code: "08",
    title: "Export Packing & Sea/Air Freight",
    detail:
      "Coordinate VCI corrosion protection, ISPM-15 seaworthy crating, container stuffing supervision, and complete export documentation.",
  },
  {
    code: "09",
    title: "After-Sales & Continuous Scorecard",
    detail:
      "Confirm arrival condition at your dock, close any corrective actions, and log supplier delivery/quality performance for repeat batches.",
  },
];

const qualificationGates = [
  { gate: "Gate 01", title: "Documents", detail: "Business registration, ISO certs, machinery & calibration lists" },
  { gate: "Gate 02", title: "On-Site Audit", detail: "Shop floor inspection of process control, tooling & traceability" },
  { gate: "Gate 03", title: "Sample / FAI", detail: "Measured first-article validation against buyer drawing CTQs" },
  { gate: "Gate 04", title: "Trial Order", detail: "Controlled initial production batch verifying repeatability & packing" },
  { gate: "Gate 05", title: "Ongoing Scorecard", detail: "Continuous tracking of on-time delivery & inspection defect rate" },
];

const cadenceItems = [
  { phase: "RFQ Review", cadence: "Structured technical query log & feasibility check" },
  { phase: "Tooling & Sample", cadence: "Milestone photos from pattern/die cut through FAI report" },
  { phase: "Batch Production", cadence: "Weekly WIP status summary with bottleneck flags" },
  { phase: "Pre-Dispatch", cadence: "Signed inspection pack, certs & container seal records" },
];

export default function HowWeWorkPage() {
  const hasSampleReport = hasPublicDownload("sample-inspection-report.pdf");
  const hasAuditChecklist = hasPublicDownload("supplier-audit-checklist.pdf");

  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <PartLabel code="WORKFLOW-09" label="PROCESS & GOVERNANCE" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            How We Work
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            Every component order follows a structured nine-stage sequence from drawing audit to
            export release, backed by a five-gate supplier qualification process.
          </p>
        </div>
      </section>

      {/* Vertical 9-step Timeline */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20">
        <div className="space-y-3 mb-10">
          <PartLabel code="TIMELINE" label="09-STEP SOURCING SEQUENCE" />
          <h2 className="font-display text-3xl font-bold text-text">
            From Drawing Upload to Dock Delivery
          </h2>
        </div>

        <ol className="relative space-y-4 border-l border-line-strong pl-6 sm:pl-8">
          {workflowSteps.map((step) => (
            <li
              key={step.code}
              className="relative rounded-[4px] border border-line bg-ink-2 p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-6 flex h-4 w-4 items-center justify-center rounded-[2px] border border-accent bg-ink"
              >
                <span className="h-1.5 w-1.5 bg-accent" />
              </span>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="font-mono text-xs font-semibold text-accent-2">
                  STEP {step.code}
                </span>
                <h3 className="font-display text-lg font-bold text-text">{step.title}</h3>
              </div>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-steel">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5-Gate Supplier Qualification Funnel (Drafting Paper) */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-8">
          <div className="space-y-2">
            <PartLabel code="QA-FUNNEL" label="SUPPLIER QUALIFICATION" variant="paper" />
            <h2 className="font-display text-3xl font-bold text-paper-ink">
              5-Gate Supplier Qualification Funnel
            </h2>
            <p className="max-w-[65ch] text-sm text-paper-steel sm:text-base">
              No plant receives production orders solely on price. Suppliers progress step by step
              through documentation, physical inspection, and measured repeat performance.
            </p>
          </div>

          <DimensionLine label="5 PROGRESSIVE QUALIFICATION GATES" variant="paper" />

          {/* Funnel SVG Schematic */}
          <div className="rounded-[4px] border border-line-paper bg-paper-2 p-6">
            <svg
              role="img"
              aria-label="5-gate supplier qualification funnel: Documents, Audit, Sample, Trial order, Ongoing scorecard"
              viewBox="0 0 1000 130"
              className="w-full h-auto hidden md:block mb-4"
            >
              {[0, 1, 2, 3, 4].map((i) => {
                const x = i * 200 + 8;
                const h = 110 - i * 14;
                const y = (130 - h) / 2;
                return (
                  <g key={i}>
                    <rect
                      x={x}
                      y={y}
                      width="174"
                      height={h}
                      rx="2"
                      fill="#F4F1EA"
                      stroke={i === 4 ? "#C2410C" : "#101828"}
                      strokeOpacity={i === 4 ? 1 : 0.35}
                      strokeWidth="1.5"
                    />
                    <text
                      x={x + 87}
                      y={y + h / 2 - 4}
                      textAnchor="middle"
                      fontSize="11"
                      fontFamily="var(--font-mono), monospace"
                      fill="#C2410C"
                    >
                      {qualificationGates[i].gate}
                    </text>
                    <text
                      x={x + 87}
                      y={y + h / 2 + 16}
                      textAnchor="middle"
                      fontSize="14"
                      fontWeight="700"
                      fontFamily="var(--font-display), sans-serif"
                      fill="#101828"
                    >
                      {qualificationGates[i].title}
                    </text>
                    {i < 4 ? (
                      <line
                        x1={x + 174}
                        y1="65"
                        x2={x + 200}
                        y2="65"
                        stroke="#0369A1"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                    ) : null}
                  </g>
                );
              })}
            </svg>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-5">
              {qualificationGates.map((gate) => (
                <div
                  key={gate.gate}
                  className="rounded-[4px] border border-line-paper bg-paper p-4"
                >
                  <span className="font-mono text-xs font-semibold text-accent-paper">
                    {gate.gate}
                  </span>
                  <h3 className="mt-1 font-display text-base font-bold text-paper-ink">
                    {gate.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-paper-steel">{gate.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conditional Downloads (only rendered when PDFs exist in /public/downloads/) */}
          {hasSampleReport || hasAuditChecklist ? (
            <div className="flex flex-wrap gap-4 pt-2">
              {hasSampleReport ? (
                <a
                  href="/downloads/sample-inspection-report.pdf"
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-paper-ink bg-paper-ink px-5 py-2.5 font-display text-sm font-semibold text-paper hover:opacity-90"
                >
                  <Download aria-hidden="true" className="h-4 w-4 text-accent" />
                  Download Sample Inspection Report
                </a>
              ) : null}
              {hasAuditChecklist ? (
                <a
                  href="/downloads/supplier-audit-checklist.pdf"
                  download
                  className="inline-flex min-h-11 items-center gap-2 rounded-[4px] border border-paper-ink bg-transparent px-5 py-2.5 font-display text-sm font-semibold text-paper-ink hover:bg-paper-2"
                >
                  <Download aria-hidden="true" className="h-4 w-4 text-accent-paper" />
                  Download Supplier Audit Checklist
                </a>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* Communication Cadence + CTA */}
      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20 space-y-10">
        <Card variant="dark" cornerMarks className="p-7 sm:p-9">
          <CornerMarks tone="cyan" size="md" />
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent-2">
            <Clock aria-hidden="true" className="h-4 w-4 text-accent" />
            <span>Buyer Communication Cadence</span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-text">
            Predictable reporting at every stage
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cadenceItems.map((c) => (
              <div key={c.phase} className="rounded-[2px] border border-line bg-ink p-4">
                <p className="font-mono text-xs text-accent-2">{c.phase}</p>
                <p className="mt-2 text-sm text-steel">{c.cadence}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-line-strong bg-ink-2 p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-text">
              Start with Step 01: send a drawing or component list
            </h2>
            <p className="mt-1 text-sm text-steel">
              NDA available prior to file upload. Files stay strictly confidential.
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
