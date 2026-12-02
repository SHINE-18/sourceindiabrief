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
    <aside aria-label="Cookie and analytics consent" className="consent-banner surface-paper">
      <p>
        <strong>Cookie preferences</strong> We store your RFQ basket and draft. Analytics are
        optional. <Link href="/privacy">Privacy policy</Link>.
      </p>
      <div>
        <Button variant="secondary" surface="paper" size="sm" onClick={() => saveDecision("essential")}>
          Essential only
        </Button>
        <Button surface="paper" size="sm" onClick={() => saveDecision("accepted")}>
          Accept analytics
        </Button>
      </div>
    </aside>
  );
}
