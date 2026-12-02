import type { Metadata } from "next";
import Link from "next/link";
import { Lock, ShieldCheck } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Drawing Confidentiality & NDA Policy",
  description:
    "How SourceInIndia protects buyer CAD models, engineering drawings, private storage buckets, and pre-upload NDA execution.",
};

// DRAFT_COPY — flagged for client & legal counsel sign-off prior to launch
export default function ConfidentialityPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="paper-opening surface-paper relative overflow-hidden border-b border-line-paper py-14 md:py-20">
        <BlueprintGrid variant="paper" />
        <div className="relative site-width space-y-4">
          <PartLabel variant="paper" code="LEGAL-03" label="IP & DRAWING HANDLING · DRAFT" />
          <h1 className="font-display text-4xl font-bold text-paper-ink">
            Drawing Confidentiality &amp; File Handling
          </h1>
          <p className="max-w-[65ch] text-base text-paper-steel">
            Protecting proprietary designs is non-negotiable. This document outlines how uploaded
            drawings are stored, who sees them, and how to execute an NDA before uploading files.
          </p>
        </div>
      </section>

      <section className="site-width py-14 space-y-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Card variant="paper" cornerMarks className="p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase text-accent-paper">
              <Lock aria-hidden="true" className="h-4 w-4 text-accent-paper" />
              <span>Private Encrypted Vault</span>
            </div>
            <h2 className="font-display text-xl font-bold text-paper-ink">
              No public file URLs
            </h2>
            <p className="text-sm leading-relaxed text-paper-steel">
              Drawings uploaded via `/submit-rfq` go directly to a locked, non-public storage bucket
              over TLS. Internal team notifications use short-lived signed links (7-day expiry);
              files are never indexed or exposed on public endpoints.
            </p>
          </Card>

          <Card variant="paper" cornerMarks className="p-6 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase text-accent-paper">
              <ShieldCheck aria-hidden="true" className="h-4 w-4 text-accent-paper" />
              <span>NDA First Option</span>
            </div>
            <h2 className="font-display text-xl font-bold text-paper-ink">
              Execute a mutual NDA prior to upload
            </h2>
            <p className="text-sm leading-relaxed text-paper-steel">
              You can submit an RFQ with the &ldquo;Please send an NDA before I share files&rdquo;
              checkbox enabled—without attaching sensitive CAD initially. Once signed, share
              controlled drawings securely.
            </p>
          </Card>
        </div>

        <Card variant="paper" className="max-w-4xl space-y-4 p-7 text-sm leading-relaxed text-paper-steel">
          <h2 className="font-display text-lg font-semibold text-paper-ink">
            Controlled Supplier Distribution &amp; Retention
          </h2>
          <p>
            Drawings are shared strictly with pre-qualified plants vetted for your component
            category on a need-to-quote basis. Whenever practical for multi-trade machines,
            assemblies are split into discrete sub-drawings rather than exposing full proprietary
            machine IP to single-process shops.
          </p>
          <p>
            If an enquiry does not proceed to active production, you may request permanent deletion
            of stored CAD and PDF records via{" "}
            <Link href="/contact" className="text-accent-paper underline underline-offset-4">
              Contact
            </Link>
            .
          </p>
          <div className="pt-2">
            <ButtonLink href="/submit-rfq" variant="primary">
              Submit Confidential RFQ
            </ButtonLink>
          </div>
        </Card>
      </section>
    </main>
  );
}
