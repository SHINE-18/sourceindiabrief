"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export const COOKIE_CONSENT_KEY = "sii-cookie-consent-v1";
export type ConsentDecision = "accepted" | "essential";

export function CookieBanner() {
  const [decision, setDecision] = useState<ConsentDecision | "unknown" | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(COOKIE_CONSENT_KEY);
      if (stored === "accepted" || stored === "essential") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setDecision(stored);
      } else {
        setDecision("unknown");
      }
    } catch {
      setDecision("unknown");
    }
  }, []);

  if (decision !== "unknown") {
    return null;
  }

  const saveDecision = (choice: ConsentDecision) => {
    try {
      window.localStorage.setItem(COOKIE_CONSENT_KEY, choice);
    } catch {}
    setDecision(choice);
    window.dispatchEvent(new CustomEvent("sii:consent-updated", { detail: choice }));
  };

  return (
    <aside
      aria-label="Cookie and analytics consent"
      className="fixed bottom-16 md:bottom-4 left-4 right-4 md:left-6 md:right-auto md:max-w-md z-40 rounded-[4px] border border-line-strong bg-ink-2 p-4 shadow-2xl"
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent-2">
        Cookie &amp; Analytics Notice
      </p>
      <p className="mt-1.5 text-xs leading-relaxed text-steel">
        We use essential browser storage for your RFQ basket and draft recovery. Optional analytics
        run only if you accept. Read our{" "}
        <Link href="/privacy" className="text-accent-2 underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button variant="primary" size="sm" onClick={() => saveDecision("accepted")}>
          Accept Analytics
        </Button>
        <Button variant="ghost" size="sm" onClick={() => saveDecision("essential")}>
          Essential Only
        </Button>
      </div>
    </aside>
  );
}

