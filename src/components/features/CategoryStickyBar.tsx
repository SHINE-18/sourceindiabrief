"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { AddToRfqButton } from "@/components/features/AddToRfqButton";
import type { CategorySlug } from "@/content/types";

interface CategoryStickyBarProps {
  sentinelId: string;
  categorySlug: CategorySlug;
  categoryCode: string;
  categoryTitle: string;
}

/**
 * Appears smoothly at top/bottom on desktop once the category hero scrolls out of view.
 */
export function CategoryStickyBar({
  sentinelId,
  categorySlug,
  categoryCode,
  categoryTitle,
}: CategoryStickyBarProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById(sentinelId);
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setVisible(!entry.isIntersecting);
        }
      },
      { threshold: 0 }
    );

    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [sentinelId]);

  if (!visible) return null;

  return (
    <div className="hidden md:block fixed inset-x-0 bottom-0 z-30 border-t border-line-paper bg-white/95 backdrop-blur-md">
      <div className="site-width flex items-center justify-between gap-4 py-3">
        <div className="flex items-center gap-3 min-w-0">
          <span className="font-mono text-xs text-accent-paper shrink-0">{categoryCode}</span>
          <span className="truncate font-display text-sm font-semibold text-paper-ink">
            {categoryTitle}
          </span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <AddToRfqButton variant="paper"
            id={`cat-${categorySlug}`}
            type="category"
            label={categoryTitle}
            categorySlug={categorySlug}
            size="sm"
          />
          <ButtonLink
            href={`/submit-rfq?category=${categorySlug}`}
            variant="primary"
            size="sm"
          >
            Submit RFQ
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

