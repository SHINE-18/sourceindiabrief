"use client";

import { useState } from "react";
import { CheckCircle2, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToastStore } from "@/components/ui/Toast";
import { trackAnalyticsEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/cn";

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const pushToast = useToastStore((s) => s.push);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setErrorMsg("Enter a valid email address");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(json.error || "Subscription failed");
        return;
      }
      setStatus("done");
      setEmail("");
      trackAnalyticsEvent("newsletter_signup");
      pushToast({
        title: "Subscribed to Market Intelligence",
        description: "You will receive technical guides and steel/foundry updates.",
        tone: "success",
      });
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please retry.");
    }
  };

  if (status === "done") {
    return (
      <div
        role="status"
        className={cn(
          "flex items-center gap-2.5 rounded-[4px] border border-emerald-400/50 bg-white p-4 text-sm text-emerald-800",
          className
        )}
      >
        <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0" />
        <span>Subscribed to SourceInIndia technical &amp; market updates.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className={cn("space-y-3", className)}>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Work email for market intelligence updates
        </label>
        <input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status === "error") setStatus("idle");
          }}
          placeholder="procurement@company.com"
          aria-invalid={status === "error"}
          className="min-h-11 flex-1 rounded-[4px] border border-line-paper bg-white px-3.5 py-2 text-sm text-paper-ink placeholder:text-paper-steel"
        />
        <Button type="submit" variant="primary" size="md" disabled={status === "submitting"}>
          <Mail aria-hidden="true" className="h-4 w-4" />
          <span>{status === "submitting" ? "Subscribing..." : "Subscribe"}</span>
        </Button>
      </div>
      {status === "error" && errorMsg ? (
        <p role="alert" className="text-xs text-red-700">
          {errorMsg}
        </p>
      ) : (
        <p className="font-mono text-[11px] text-paper-steel">
          Periodic engineering notes, foundry checklists &amp; raw-alloy market briefings. No spam.
        </p>
      )}
    </form>
  );
}

