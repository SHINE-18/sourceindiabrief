import { cn } from "@/lib/cn";

export interface DimensionLineProps {
  label: string;
  align?: "left" | "center" | "right";
  variant?: "dark" | "paper";
  className?: string;
}

/**
 * SVG drafting dimension line with perpendicular end ticks and mono measurement callout.
 * Pure CSS stroke animation respects `prefers-reduced-motion` with zero JS hydration overhead.
 */
export function DimensionLine({
  label,
  align = "center",
  variant = "dark",
  className,
}: DimensionLineProps) {
  const lineColor = variant === "paper" ? "stroke-paper-ink/35" : "stroke-accent-2/55";
  const tickColor = variant === "paper" ? "stroke-paper-ink/60" : "stroke-accent-2";
  const labelColor =
    variant === "paper"
      ? "text-paper-steel bg-paper border-line-paper"
      : "text-accent-2 bg-ink border-line-strong";

  const justifyClass =
    align === "left" ? "justify-start" : align === "right" ? "justify-end" : "justify-center";

  return (
    <div
      className={cn("relative flex items-center w-full py-2", justifyClass, className)}
      aria-hidden="true"
    >
      <svg
        className="w-full h-4 overflow-visible"
        viewBox="0 0 800 16"
        preserveAspectRatio="none"
      >
        <line x1="1" y1="2" x2="1" y2="14" className={tickColor} strokeWidth="1.5" />
        <line x1="799" y1="2" x2="799" y2="14" className={tickColor} strokeWidth="1.5" />
        <line
          x1="1"
          y1="8"
          x2="799"
          y2="8"
          className={cn(lineColor, "blueprint-draw-stroke")}
          strokeWidth="1"
        />
      </svg>

      <span
        className={cn(
          "absolute px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-[0.12em] border rounded-[2px]",
          align === "left" && "left-4",
          align === "center" && "left-1/2 -translate-x-1/2",
          align === "right" && "right-4",
          labelColor
        )}
      >
        {label}
      </span>
    </div>
  );
}
