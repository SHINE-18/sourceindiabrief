import { cn } from "@/lib/cn";

export interface SectionCutProps {
  variant?: "strip" | "corner" | "block";
  className?: string;
}

/**
 * 45-degree diagonal engineering section-cut hatch for corners and structural dividers.
 */
export function SectionCut({ variant = "strip", className }: SectionCutProps) {
  if (variant === "corner") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-0 right-0 z-10 h-10 w-10 section-cut-hatch border-t border-l border-line-strong",
          "[clip-path:polygon(100%_0,100%_100%,0_100%)]",
          className
        )}
      />
    );
  }

  if (variant === "block") {
    return (
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none section-cut-hatch border border-line",
          className
        )}
      />
    );
  }

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none h-2.5 w-full section-cut-hatch section-cut-moving border-y border-line",
        className
      )}
    />
  );
}

