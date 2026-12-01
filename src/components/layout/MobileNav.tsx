"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ShoppingBag, X } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

interface MobileNavProps {
  open: boolean;
  onClose: () => void;
  basketCount: number;
}

type AccordionSection = "what-we-source" | "services" | "industries" | null;

export function MobileNav({ open, onClose, basketCount }: MobileNavProps) {
  const [expanded, setExpanded] = useState<AccordionSection>("what-we-source");

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  const toggleSection = (key: Exclude<AccordionSection, null>) => {
    setExpanded((prev) => (prev === key ? null : key));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 flex flex-col bg-ink text-text lg:hidden"
    >
      <div className="flex items-center justify-between border-b border-line-strong px-5 py-4">
        <Logo size="sm" />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-strong text-text hover:border-accent-2 cursor-pointer"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-6">
        <div className="divide-y divide-line border-y border-line">
          {/* What We Source */}
          <div>
            <button
              type="button"
              aria-expanded={expanded === "what-we-source"}
              onClick={() => toggleSection("what-we-source")}
              className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-base font-semibold text-text cursor-pointer"
            >
              <span>What We Source</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-accent-2 transition-transform",
                  expanded === "what-we-source" && "rotate-180"
                )}
              />
            </button>
            {expanded === "what-we-source" ? (
              <div className="space-y-1 pb-4 pl-3">
                <Link
                  href="/what-we-source"
                  onClick={onClose}
                  className="block py-2 font-mono text-xs uppercase tracking-[0.1em] text-accent"
                >
                  View all 8 categories →
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/what-we-source/${cat.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between py-2 text-sm text-steel hover:text-text"
                  >
                    <span>{cat.title}</span>
                    <span className="font-mono text-[11px] text-accent-2">{cat.code}</span>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {/* Services */}
          <div>
            <button
              type="button"
              aria-expanded={expanded === "services"}
              onClick={() => toggleSection("services")}
              className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-base font-semibold text-text cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-accent-2 transition-transform",
                  expanded === "services" && "rotate-180"
                )}
              />
            </button>
            {expanded === "services" ? (
              <div className="space-y-1 pb-4 pl-3">
                <Link
                  href="/services"
                  onClick={onClose}
                  className="block py-2 font-mono text-xs uppercase tracking-[0.1em] text-accent"
                >
                  Services overview →
                </Link>
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    onClick={onClose}
                    className="block py-2 text-sm text-steel hover:text-text"
                  >
                    {svc.title}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {/* Industries */}
          <div>
            <button
              type="button"
              aria-expanded={expanded === "industries"}
              onClick={() => toggleSection("industries")}
              className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-base font-semibold text-text cursor-pointer"
            >
              <span>Industries</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-accent-2 transition-transform",
                  expanded === "industries" && "rotate-180"
                )}
              />
            </button>
            {expanded === "industries" ? (
              <div className="space-y-1 pb-4 pl-3">
                <Link
                  href="/industries"
                  onClick={onClose}
                  className="block py-2 font-mono text-xs uppercase tracking-[0.1em] text-accent"
                >
                  All 6 sectors →
                </Link>
                {industries.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    onClick={onClose}
                    className="block py-2 text-sm text-steel hover:text-text"
                  >
                    {ind.title}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <Link
            href="/why-india"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-text"
          >
            Why India
          </Link>
          <Link
            href="/how-we-work"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-text"
          >
            How We Work
          </Link>
          <Link
            href="/insights"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-text"
          >
            Insights
          </Link>
          <Link
            href="/about"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-steel"
          >
            About
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-steel"
          >
            Contact
          </Link>
        </div>

        <div className="mt-6 space-y-3">
          <Link
            href="/submit-rfq"
            onClick={onClose}
            className="flex min-h-11 items-center justify-between rounded-[4px] border border-line-strong bg-ink-2 px-4 py-2.5 text-sm text-text"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em]">
              <ShoppingBag aria-hidden="true" className="h-4 w-4 text-accent-2" />
              RFQ Basket
            </span>
            <span className="rounded-[2px] bg-ink-3 px-2 py-0.5 font-mono text-xs text-accent-2">
              {basketCount}
            </span>
          </Link>
          <ButtonLink href="/submit-rfq" onClick={onClose} variant="primary" className="w-full">
            Submit RFQ
          </ButtonLink>
        </div>
      </nav>
    </div>
  );
}

