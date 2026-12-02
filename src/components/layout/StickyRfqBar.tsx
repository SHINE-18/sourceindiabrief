"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ClipboardList } from "lucide-react";
import { useBasketCount } from "@/lib/rfq/basket-store";

/**
 * Global sticky mobile bottom bar for direct RFQ entry on small viewports.
 * Hidden automatically on `/submit-rfq` routes where the form itself is active.
 */
export function StickyRfqBar() {
  const pathname = usePathname();
  const basketCount = useBasketCount();

  if (pathname.startsWith("/submit-rfq")) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line-paper bg-white/95 px-4 py-2.5 backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 font-mono text-xs text-paper-steel">
          <ClipboardList aria-hidden="true" className="h-4 w-4 text-accent-paper" />
          <span>
            Basket: <strong className="text-paper-ink">{basketCount}</strong>
          </span>
        </div>
        <Link
          href="/submit-rfq"
          className="inline-flex min-h-10 flex-1 max-w-[200px] items-center justify-center gap-2 rounded-[4px] bg-accent px-4 py-2 font-display text-sm font-semibold text-ink hover:bg-accent-hover"
        >
          <span>Submit RFQ</span>
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

