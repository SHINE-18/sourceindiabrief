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
  title: "Insights — Technical Sourcing Guides",
  description:
    "Engineering guides on wear alloys, casting drawings, Indian foundry audits, IP protection, Incoterms, and raw material drivers.",
};

export default function InsightsPage() {
  const posts = getAllInsights(true);

  return (
    <main id="main-content" className="flex-1">
      <section className="editorial-opening surface-paper">
        <BlueprintGrid variant="dark" className="editorial-backdrop backdrop-machining" />
        <div className="editorial-copy space-y-5">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.12] tracking-[-0.025em] text-paper-ink sm:text-5xl">
            Engineering &amp; sourcing insights
          </h1>
          <p className="max-w-[55ch] text-base leading-relaxed text-paper-steel sm:text-lg">
            Practical technical guidance for procurement managers and design engineers sourcing
            castings, machined parts, wear components, and industrial assemblies from India.
          </p>
          <Link
            href="/insights/feed.xml"
            className="inline-flex items-center gap-1.5 text-sm text-accent-paper hover:text-paper-ink"
          >
            <Rss aria-hidden="true" className="h-3.5 w-3.5" />
            <span>RSS feed</span>
          </Link>
        </div>
      </section>

      <section className="site-width py-16 md:py-20 space-y-16">
        <InsightsListingClient posts={posts} />

        <Card variant="paper" cornerMarks className="p-7 sm:p-9">
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-6">
              <PartLabel variant="paper" code="NEWSLETTER" label="MARKET INTELLIGENCE" />
              <h2 className="font-display text-2xl font-bold text-paper-ink">
                Receive sourcing guides &amp; foundry market updates
              </h2>
              <p className="text-sm text-paper-steel">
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
