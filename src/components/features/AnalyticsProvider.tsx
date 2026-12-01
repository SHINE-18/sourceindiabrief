"use client";

import { useEffect, useState } from "react";
import { hasAnalyticsConsent } from "@/lib/analytics/events";

/**
 * Loads Plausible Analytics strictly after explicit user cookie consent
 * AND only when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is configured.
 */
export function AnalyticsProvider() {
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN?.trim() || "";
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const syncConsent = () => setConsented(hasAnalyticsConsent());
    syncConsent();

    const onUpdated = () => syncConsent();
    window.addEventListener("sii:consent-updated", onUpdated);
    return () => window.removeEventListener("sii:consent-updated", onUpdated);
  }, []);

  useEffect(() => {
    if (!domain || !consented) return;
    if (document.getElementById("plausible-script")) return;

    const script = document.createElement("script");
    script.id = "plausible-script";
    script.defer = true;
    script.dataset.domain = domain;
    script.src = "https://plausible.io/js/script.js";
    document.head.appendChild(script);
  }, [domain, consented]);

  return null;
}

