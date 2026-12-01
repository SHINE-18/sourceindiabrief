import Link from "next/link";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { siteConfig } from "@/content/site-config";

export default function HomePage() {
  return (
    <main id="main-content" className="relative flex-1 overflow-hidden">
      <BlueprintGrid variant="dark" />
      <div className="relative mx-auto flex max-w-[1320px] flex-col gap-6 px-6 py-24">
        <div className="flex items-center justify-between">
          <Logo />
          <PartLabel code="PHASE-0" label="BLUEPRINT SCAFFOLD" />
        </div>
        <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-6xl">
          {siteConfig.tagline}
        </h1>
        <p className="max-w-[65ch] text-base text-steel">
          Phase 0 foundation is active: design tokens, fonts, Blueprint signature components,
          SmartImage placeholder system, and strict TypeScript configuration.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          {process.env.NODE_ENV !== "production" ? (
            <ButtonLink href="/design-system" variant="primary">
              Inspect Design System
            </ButtonLink>
          ) : null}
          <Link
            href="/what-we-source"
            className="inline-flex min-h-11 items-center rounded-[4px] border border-accent-2/70 px-5 py-2.5 font-display text-sm font-semibold text-accent-2 hover:bg-accent-2/10"
          >
            What We Source (Phase 2)
          </Link>
        </div>
      </div>
    </main>
  );
}
