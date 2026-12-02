"use client";

import Link from "next/link";
import { useId, useState, type ReactNode } from "react";
import { Minus, Plus } from "lucide-react";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import type { CategorySlug } from "@/content/types";

export type CapabilityPreview = {
  slug: CategorySlug;
  code: string;
  title: string;
  summary: string;
  quotationInputs?: string;
  image: ReactNode;
};

export function CapabilityIndex({ families }: { families: CapabilityPreview[] }) {
  const [active, setActive] = useState(0);
  const id = useId();

  return (
    <ul className="capability-index" aria-label="Manufacturing disciplines">
      {families.map((family, index) => {
        const selected = index === active;
        const trigger = `${id}-family-${index}`;
        const panel = `${id}-preview-${index}`;
        return (
          <li key={family.slug} className="capability-entry">
            <button
              type="button"
              id={trigger}
              className="capability-trigger"
              style={{ gridRow: index + 1 }}
              aria-expanded={selected}
              aria-controls={panel}
              onPointerEnter={(event) => {
                if (
                  event.pointerType === "mouse" &&
                  window.matchMedia("(min-width: 821px) and (hover: hover)").matches
                ) {
                  setActive(index);
                }
              }}
              onClick={() => setActive(index)}
            >
              <span className="capability-code">{family.code}</span>
              <span>{family.title}</span>
              {selected ? (
                <Minus size={17} aria-hidden="true" />
              ) : (
                <Plus size={17} aria-hidden="true" />
              )}
            </button>
            <div
              hidden={!selected}
              id={panel}
              role="region"
              aria-labelledby={trigger}
              className="capability-preview"
              style={{ gridRow: `1 / span ${families.length}` }}
            >
              <Link
                className="capability-photo"
                href={`/what-we-source/${family.slug}`}
                aria-label={`Explore ${family.title}`}
              >
                {family.image}
              </Link>
              <div className="capability-caption">
                <span>{family.title}</span>
                <span>
                  {String(index + 1).padStart(2, "0")} / {String(families.length).padStart(2, "0")}
                </span>
              </div>
              <p>{family.summary}</p>
              {family.quotationInputs && (
                <p className="capability-inputs">For quotation · {family.quotationInputs}</p>
              )}
              <div className="capability-actions">
                <Link className="text-link" href={`/what-we-source/${family.slug}`}>
                  Inspect specifications
                </Link>
                <Link className="text-link" href={`/submit-rfq?category=${family.slug}`}>
                  Quote family
                </Link>
                <AddToRfqButton
                  variant="paper"
                  id={`cat-${family.slug}`}
                  type="category"
                  categorySlug={family.slug}
                  label={family.title}
                />
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
