"use client";

import { useEffect, useRef, useState } from "react";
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
  const [expanded, setExpanded] = useState<AccordionSection>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1200px)");
    const closeOnDesktop = () => { if (desktop.matches) onClose(); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, [open, onClose]);

  if (!open) return null;

  const toggleSection = (key: Exclude<AccordionSection, null>) => {
    setExpanded((prev) => (prev === key ? null : key));
  };

  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      aria-label="Mobile navigation menu"
      className="surface-paper fixed inset-0 m-0 flex h-dvh w-full max-h-none max-w-none flex-col bg-white text-paper-ink min-[1200px]:hidden"
    >
      <div className="flex items-center justify-between border-b border-line-paper px-5 py-4">
        <Logo variant="paper" size="sm" onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-paper text-paper-ink hover:border-accent cursor-pointer"
        >
          <X aria-hidden="true" className="h-5 w-5" />
        </button>
      </div>

      <nav aria-label="Mobile primary navigation" className="flex-1 overflow-y-auto px-5 py-6">
        <div className="divide-y divide-line-paper border-y border-line-paper">
          {/* What We Source */}
          <div>
            <button
              type="button"
              aria-expanded={expanded === "what-we-source"}
              onClick={() => toggleSection("what-we-source")}
              className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-base font-semibold text-paper-ink cursor-pointer"
            >
              <span>What We Source</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-accent-paper transition-transform",
                  expanded === "what-we-source" && "rotate-180"
                )}
              />
            </button>
            {expanded === "what-we-source" ? (
              <div className="space-y-1 pb-5 pl-4">
                <Link
                  href="/what-we-source"
                  onClick={onClose}
                  className="flex min-h-11 items-center font-medium text-sm text-accent-paper"
                >
                  View all 8 categories →
                </Link>
                {categories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/what-we-source/${cat.slug}`}
                    onClick={onClose}
                    className="flex min-h-11 items-center py-2 text-base text-paper-steel hover:text-paper-ink"
                  >
                    <span>{cat.title}</span>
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
              className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-base font-semibold text-paper-ink cursor-pointer"
            >
              <span>Services</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-accent-paper transition-transform",
                  expanded === "services" && "rotate-180"
                )}
              />
            </button>
            {expanded === "services" ? (
              <div className="space-y-1 pb-5 pl-4">
                <Link
                  href="/services"
                  onClick={onClose}
                  className="flex min-h-11 items-center font-medium text-sm text-accent-paper"
                >
                  Services overview →
                </Link>
                {services.map((svc) => (
                  <Link
                    key={svc.slug}
                    href={`/services/${svc.slug}`}
                    onClick={onClose}
                    className="flex min-h-11 items-center py-2 text-base text-paper-steel hover:text-paper-ink"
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
              className="flex min-h-12 w-full items-center justify-between py-3 text-left font-display text-base font-semibold text-paper-ink cursor-pointer"
            >
              <span>Industries</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 text-accent-paper transition-transform",
                  expanded === "industries" && "rotate-180"
                )}
              />
            </button>
            {expanded === "industries" ? (
              <div className="space-y-1 pb-5 pl-4">
                <Link
                  href="/industries"
                  onClick={onClose}
                  className="flex min-h-11 items-center font-medium text-sm text-accent-paper"
                >
                  All 6 sectors →
                </Link>
                {industries.map((ind) => (
                  <Link
                    key={ind.slug}
                    href={`/industries/${ind.slug}`}
                    onClick={onClose}
                    className="flex min-h-11 items-center py-2 text-base text-paper-steel hover:text-paper-ink"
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
            className="flex min-h-12 items-center font-display text-base font-semibold text-paper-ink"
          >
            Why India
          </Link>
          <Link
            href="/how-we-work"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-paper-ink"
          >
            How We Work
          </Link>
          <Link
            href="/insights"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-paper-ink"
          >
            Insights
          </Link>
          <Link
            href="/about"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-paper-steel"
          >
            About
          </Link>
          <Link
            href="/contact"
            onClick={onClose}
            className="flex min-h-12 items-center font-display text-base font-semibold text-paper-steel"
          >
            Contact
          </Link>
        </div>

        <div className="mt-6 space-y-3">
          <Link
            href="/submit-rfq"
            onClick={onClose}
            className="flex min-h-11 items-center justify-between rounded-[4px] border border-line-paper bg-paper px-4 py-2.5 text-sm text-paper-ink"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.08em]">
              <ShoppingBag aria-hidden="true" className="h-4 w-4 text-accent-paper" />
              RFQ Basket
            </span>
            <span className="rounded-[2px] bg-paper-2 px-2 py-0.5 font-mono text-xs text-accent-paper">
              {basketCount}
            </span>
          </Link>
          <ButtonLink href="/submit-rfq" onClick={onClose} variant="primary" className="w-full">
            Submit RFQ
          </ButtonLink>
        </div>
      </nav>
    </dialog>
  );
}
