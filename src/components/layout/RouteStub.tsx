import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";

export interface RouteStubProps {
  code: string;
  title: string;
  description: string;
  targetPhase: string;
}

export function RouteStub({ code, title, description, targetPhase }: RouteStubProps) {
  return (
    <main id="main-content" className="relative flex-1 overflow-hidden py-16 md:py-24">
      <BlueprintGrid variant="dark" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="max-w-2xl space-y-5 rounded-[4px] border border-line-strong bg-ink-2/90 p-8 sm:p-10">
          <PartLabel code={code} label={targetPhase} />
          <h1 className="font-display text-3xl font-bold text-text sm:text-4xl">{title}</h1>
          <p className="text-base text-steel">{description}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <ButtonLink href="/" variant="secondary">
              Return Home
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

