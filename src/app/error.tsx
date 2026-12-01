"use client";

import { useEffect } from "react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
import { Button, ButtonLink } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled route error:", error);
  }, [error]);

  return (
    <main id="main-content" className="relative flex-1 overflow-hidden py-24 md:py-32">
      <BlueprintGrid variant="dark" />
      <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6">
        <div className="max-w-2xl space-y-5 rounded-[4px] border border-line-strong bg-ink-2/90 p-8 sm:p-12">
          <PartLabel code="ERR-500" label="RUNTIME FAULT" variant="accent" />
          <h1 className="font-display text-4xl font-bold text-text">
            Something went wrong loading this page
          </h1>
          <p className="text-base text-steel">
            An unexpected application error occurred. You can retry loading this sheet or return
            to the main sourcing directory.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Button variant="primary" onClick={reset}>
              Retry Sheet
            </Button>
            <ButtonLink href="/" variant="secondary">
              Return Home
            </ButtonLink>
          </div>
        </div>
      </div>
    </main>
  );
}

