"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItemData {
  id?: string;
  question: string;
  answer: string;
  code?: string;
}

export interface AccordionProps {
  items: AccordionItemData[];
  defaultOpenIndex?: number | null;
  variant?: "dark" | "paper";
  className?: string;
}

/**
 * Accessible keyboard-operable disclosure accordion.
 * Uses native button controls + aria-expanded/aria-controls with crisp 44px+ hit targets.
 */
export function Accordion({
  items,
  defaultOpenIndex = 0,
  variant = "dark",
  className,
}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpenIndex);
  const baseId = useId();
  const isPaper = variant === "paper";

  return (
    <div
      className={cn(
        "divide-y rounded-[4px] border",
        isPaper
          ? "divide-line-paper border-line-paper bg-paper surface-paper"
          : "divide-line border-line-strong bg-ink-2",
        className
      )}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const triggerId = `${baseId}-trigger-${idx}`;
        const panelId = `${baseId}-panel-${idx}`;

        return (
          <div key={item.id ?? `${item.question}-${idx}`}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className={cn(
                  "flex w-full min-h-12 items-center justify-between gap-4 px-5 py-4 text-left transition-colors cursor-pointer",
                  isPaper
                    ? "text-paper-ink hover:bg-paper-2/70"
                    : "text-text hover:bg-ink-3/60"
                )}
              >
                <span className="flex items-baseline gap-3">
                  <span
                    className={cn(
                      "font-mono text-xs shrink-0",
                      isPaper ? "text-accent-paper" : "text-accent"
                    )}
                  >
                    {item.code ?? String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-base font-semibold leading-snug">
                    {item.question}
                  </span>
                </span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "h-4 w-4 shrink-0 transition-transform duration-200 motion-reduce:transition-none",
                    isPaper ? "text-paper-steel" : "text-accent-2",
                    isOpen && "rotate-180"
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className="accordion-panel"
            >
              <div>
                <p className={cn("max-w-[74ch] px-5 pb-5 pt-1 pl-12 text-sm leading-relaxed",
                  isPaper ? "text-paper-steel" : "text-steel")}>
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
