import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="main-content" className="relative flex-1 overflow-hidden py-24 md:py-32">
      <BlueprintGrid variant="paper" />
      <div className="relative site-width">
        <div className="max-w-2xl space-y-5 rounded-[4px] border border-line-paper bg-paper/90 p-8 sm:p-12">
          <PartLabel code="ERR-404" label="DRAWING SHEET NOT FOUND" variant="paper" />
          <h1 className="font-display text-4xl font-bold text-paper-ink sm:text-5xl">
            Requested page not found
          </h1>
          <p className="text-base text-paper-steel">
            The route you requested has moved or does not exist. Navigate back to the sourcing
            index or submit a drawing directly through the RFQ Desk.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/" variant="secondary" surface="paper">
              Back to Home
            </ButtonLink>
            <ButtonLink href="/what-we-source" variant="ghost" surface="paper">
              What We Source
            </ButtonLink>
            <ButtonLink href="/submit-rfq" variant="primary">
              Submit RFQ
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}

