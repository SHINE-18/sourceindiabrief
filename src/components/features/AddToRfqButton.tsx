"use client";

import { Check, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useToastStore } from "@/components/ui/Toast";
import type { CategorySlug } from "@/content/types";
import { trackAnalyticsEvent } from "@/lib/analytics/events";
import { cn } from "@/lib/cn";
import { useRfqBasketStore } from "@/lib/rfq/basket-store";

export interface AddToRfqButtonProps {
  id: string;
  type: "category" | "part";
  label: string;
  categorySlug: CategorySlug;
  variant?: "dark" | "paper";
  size?: "sm" | "md";
  className?: string;
}

export function AddToRfqButton({
  id,
  type,
  label,
  categorySlug,
  variant = "dark",
  size = "sm",
  className,
}: AddToRfqButtonProps) {
  const items = useRfqBasketStore((state) => state.items);
  const addItem = useRfqBasketStore((state) => state.addItem);
  const removeItem = useRfqBasketStore((state) => state.removeItem);
  const pushToast = useToastStore((state) => state.push);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const isAdded = mounted && items.some((item) => item.id === id);

  const handleClick = () => {
    if (isAdded) {
      removeItem(id);
      pushToast({
        title: "Removed from RFQ basket",
        description: label,
        tone: "info",
      });
      return;
    }

    addItem({ id, type, label, categorySlug });
    trackAnalyticsEvent("basket_add", { category: categorySlug, itemType: type });
    pushToast({
      title: "Added to RFQ basket",
      description: `${label} queued for quotation.`,
      tone: "success",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-pressed={isAdded}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-[4px] border font-mono text-xs uppercase tracking-[0.06em] transition-colors cursor-pointer",
        size === "sm" ? "min-h-9 px-3 py-1.5" : "min-h-11 px-4 py-2",
        isAdded
          ? variant === "paper"
            ? "border-accent-paper bg-accent-paper/10 text-accent-paper font-semibold"
            : "border-accent bg-accent/15 text-accent font-semibold"
          : variant === "paper"
            ? "border-line-paper bg-transparent text-paper-ink hover:border-paper-ink/45"
            : "border-line-strong bg-transparent text-steel hover:border-accent-2 hover:text-accent-2",
        className
      )}
    >
      {isAdded ? (
        <>
          <Check aria-hidden="true" className="h-3.5 w-3.5" />
          <span>In RFQ</span>
        </>
      ) : (
        <>
          <Plus aria-hidden="true" className="h-3.5 w-3.5" />
          <span>Add to RFQ</span>
        </>
      )}
    </button>
  );
}

