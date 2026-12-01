import { cn } from "@/lib/cn";

export interface CornerMarksProps {
  tone?: "cyan" | "orange" | "paper" | "subtle";
  size?: "sm" | "md";
  className?: string;
}

/**
 * Architectural crop-mark corners placed around image frames and technical cards.
 */
export function CornerMarks({ tone = "cyan", size = "md", className }: CornerMarksProps) {
  const len = size === "sm" ? "w-2.5 h-2.5" : "w-3.5 h-3.5";
  const colorClass =
    tone === "orange"
      ? "border-accent"
      : tone === "paper"
        ? "border-paper-ink/45"
        : tone === "subtle"
          ? "border-line-strong"
          : "border-accent-2/75";

  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 z-10", className)}>
      <span className={cn("absolute top-0 left-0 border-t border-l", len, colorClass)} />
      <span className={cn("absolute top-0 right-0 border-t border-r", len, colorClass)} />
      <span className={cn("absolute bottom-0 left-0 border-b border-l", len, colorClass)} />
      <span className={cn("absolute bottom-0 right-0 border-b border-r", len, colorClass)} />
    </div>
  );
}

