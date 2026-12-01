import { cn } from "@/lib/cn";

export interface PartLabelProps {
  code: string;
  label?: string;
  variant?: "dark" | "paper" | "accent";
  className?: string;
}

/**
 * Technical mono part-number badge used across cards, figures, and section headings.
 */
export function PartLabel({ code, label, variant = "dark", className }: PartLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] rounded-[2px] px-2 py-1 border",
        variant === "dark" &&
          "bg-ink-2/90 text-accent-2 border-line-strong",
        variant === "paper" &&
          "bg-paper-2 text-paper-ink border-line-paper",
        variant === "accent" &&
          "bg-accent/15 text-accent border-accent/40",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-1.5 w-1.5 shrink-0",
          variant === "paper" ? "bg-accent-paper" : "bg-accent"
        )}
      />
      <span>{code}</span>
      {label ? (
        <>
          <span aria-hidden="true" className="opacity-40">
            /
          </span>
          <span className="opacity-90">{label}</span>
        </>
      ) : null}
    </span>
  );
}

