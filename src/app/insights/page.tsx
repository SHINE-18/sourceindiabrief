import type { Metadata } from "next";
import Link from "next/link";
import { Rss } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { InsightsListingClient } from "@/components/features/InsightsListingClient";
import { NewsletterForm } from "@/components/features/NewsletterForm";
import { Card } from "@/components/ui/Card";
import { getAllInsights } from "@/lib/insights";

export const metadata: Metadata = {
  title: "Insights — Technical Sourcing Guides & Market Intelligence",
  description:
    "Engineering guides on wear alloys, casting drawings, Indian foundry audits, IP protection, Incoterms, and raw material drivers.",
};

export default function InsightsPage() {
  const posts = getAllInsights(true);

  return (
    <main id="main-content" className="flex-1">
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <PartLabel code="INSIGHTS-DESK" label="TECHNICAL & SOURCING BRIEFS" />
            <Link
              href="/insights/feed.xml"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-2 hover:text-accent"
            >
              <Rss aria-hidden="true" className="h-3.5 w-3.5" />
              <span>RSS Feed</span>
            </Link>
          </div>

          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Engineering &amp; Sourcing Insights
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            Practical technical guidance for procurement managers and design engineers sourcing
            castings, machined parts, wear components, and industrial assemblies from India.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20 space-y-16">
        <InsightsListingClient posts={posts} />

        <Card variant="raised" cornerMarks className="p-7 sm:p-9">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-6">
              <PartLabel code="NEWSLETTER" label="MARKET INTELLIGENCE" />
              <h2 className="font-display text-2xl font-bold text-text">
                Receive sourcing guides &amp; foundry market updates
              </h2>
              <p className="text-sm text-steel">
                Practical briefings on alloy price moves, inspection practices, and build-to-print
                engineering lessons.
              </p>
            </div>
            <div className="lg:col-span-6">
              <NewsletterForm />
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
}
