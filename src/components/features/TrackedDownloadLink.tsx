"use client";

import { Download } from "lucide-react";
import { trackAnalyticsEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/cn";

export function TrackedDownloadLink({
  href,
  label,
  variant = "solid",
}: {
  href: string;
  label: string;
  variant?: "solid" | "outline";
}) {
  return (
    <a
      href={href}
      download
      onClick={() => trackAnalyticsEvent("download_click", { file: href })}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-[4px] border px-5 py-2.5 font-display text-sm font-semibold transition-colors",
        variant === "solid"
          ? "border-paper-ink bg-paper-ink text-paper hover:opacity-90"
          : "border-paper-ink bg-transparent text-paper-ink hover:bg-paper-2"
      )}
    >
      <Download aria-hidden="true" className={cn("h-4 w-4", variant === "solid" ? "text-accent-2" : "text-accent-paper")} />
      <span>{label}</span>
    </a>
  );
}

