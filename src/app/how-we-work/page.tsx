import { PageOpening } from "@/components/layout/PageOpening";
import type { Metadata } from "next";
import { ArrowRight, Clock } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { DimensionLine } from "@/components/blueprint/DimensionLine";
import { PartLabel } from "@/components/blueprint/PartLabel";
import Image from "next/image";
import { TrackedDownloadLink } from "@/components/features/TrackedDownloadLink";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { hasPublicDownload } from "@/lib/media";

export const metadata: Metadata = {
  title: "How We Work — 9-Step Sourcing Process",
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
      <PageOpening
        label="Our process"
        title="A disciplined path from requirement to reliable supply."
        summary="We make international sourcing clear, structured and accountable."
        image="/images/editorial/how-we-work.webp"
        imageAlt="Technician inspecting a flange with a coordinate measuring machine"
      />
      {/* Vertical 9-step Timeline */}
      <section className="site-width scene process-timeline">
        <div className="space-y-4 lg:sticky lg:top-24">
          <PartLabel variant="paper" code="TIMELINE" label="09-STEP SOURCING SEQUENCE" />
          <h2 className="font-display text-3xl font-bold text-paper-ink">
            From Drawing Upload to Dock Delivery
          </h2>
          <figure><Image src="/images/editorial/process-workbench.webp" alt="Machined housing and shaft beside an engineering drawing and caliper" width={1254} height={1254} sizes="(max-width: 768px) 100vw, 45vw" /><figcaption className="mt-2 text-sm text-paper-steel">Illustrative housing and shaft.</figcaption></figure>
        </div>

        <ol className="relative space-y-4 border-l border-line-paper pl-6 sm:pl-8">
          {workflowSteps.map((step) => (
            <li
              key={step.code}
              className="relative rounded-[4px] border border-line-paper bg-paper p-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[31px] sm:-left-[39px] top-6 flex h-4 w-4 items-center justify-center rounded-[2px] border border-accent bg-white"
              >
                <span className="h-1.5 w-1.5 bg-accent" />
              </span>
              <div className="flex flex-wrap items-baseline gap-3">
                <span className="process-step-label">
                  STEP {step.code}
                </span>
                <h3 className="font-display text-lg font-bold text-paper-ink">{step.title}</h3>
              </div>
              <p className="mt-2 max-w-[70ch] text-sm leading-relaxed text-paper-steel">{step.detail}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 5-Gate Supplier Qualification Funnel (Drafting Paper) */}
      <section className="surface-paper relative border-y border-line-paper bg-paper py-16 text-paper-ink md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-8">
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

          <div className="qualification-panel">
            <div className="qualification-gates">
              {qualificationGates.map((gate) => (
                <div
                  key={gate.gate}
                  className="qualification-gate"
                >
                  <span className="qualification-gate-label">
                    {gate.gate}
                  </span>
                  <h3 className="qualification-gate-title">
                    {gate.title}
                  </h3>
                  <p className="qualification-gate-detail">{gate.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Conditional Downloads (only rendered when PDFs exist in /public/downloads/) */}
          {hasSampleReport || hasAuditChecklist ? (
            <div className="flex flex-wrap gap-4 pt-2">
              {hasSampleReport ? (
                <TrackedDownloadLink
                  href="/downloads/sample-inspection-report.pdf"
                  label="Download Sample Inspection Report"
                  variant="solid"
                />
              ) : null}
              {hasAuditChecklist ? (
                <TrackedDownloadLink
                  href="/downloads/supplier-audit-checklist.pdf"
                  label="Download Supplier Audit Checklist"
                  variant="outline"
                />
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {/* Communication Cadence + CTA */}
      <section className="site-width py-16 md:py-20 space-y-10">
        <Card variant="paper" cornerMarks className="p-7 sm:p-9">
          <CornerMarks tone="cyan" size="md" />
          <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent-paper">
            <Clock aria-hidden="true" className="h-4 w-4 text-accent-paper" />
            <span>Buyer Communication Cadence</span>
          </div>
          <h2 className="mt-3 font-display text-2xl font-bold text-paper-ink">
            Predictable reporting at every stage
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cadenceItems.map((c) => (
              <div key={c.phase} className="rounded-[2px] border border-line-paper bg-white p-4">
                <p className="font-mono text-xs text-accent-paper">{c.phase}</p>
                <p className="mt-2 text-sm text-paper-steel">{c.cadence}</p>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-line-paper bg-paper p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-paper-ink">
              Start with Step 01: send a drawing or component list
            </h2>
            <p className="mt-1 text-sm text-paper-steel">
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
