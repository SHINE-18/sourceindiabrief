"use client";

import { COOKIE_CONSENT_KEY } from "@/components/features/CookieBanner";

export type AnalyticsEventName =
  | "rfq_start"
  | "rfq_step_complete"
  | "rfq_submit"
  | "basket_add"
  | "category_view"
  | "download_click"
  | "newsletter_signup";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string | number> }) => void;
  }
}

export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(COOKIE_CONSENT_KEY) === "accepted";
  } catch {
    return false;
  }
}

/**
 * Emits consent-gated analytics events to Plausible (if configured & consented).
 * Never fires tracking calls when the visitor chose Essential Only or has not consented.
 */
export function trackAnalyticsEvent(
  event: AnalyticsEventName,
  props?: Record<string, string | number>
): void {
  if (!hasAnalyticsConsent()) return;
  if (typeof window !== "undefined" && typeof window.plausible === "function") {
    window.plausible(event, props ? { props } : undefined);
  }
}

