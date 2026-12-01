import Link from "next/link";
import { cn } from "@/lib/cn";

export interface LogoProps {
  variant?: "dark" | "paper";
  size?: "sm" | "md";
  className?: string;
  href?: string;
}

/**
 * Brand wordmark in Space Grotesk with precision orange datum square and tick mark.
 * Isolated to a single component so an official SVG mark can replace it in one edit.
 */
export function Logo({
  variant = "dark",
  size = "md",
  className,
  href = "/",
}: LogoProps) {
  const inner = (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex items-center justify-center border rounded-[2px]",
          size === "sm" ? "h-6 w-6" : "h-7 w-7",
          variant === "paper"
            ? "border-paper-ink/30 bg-paper-2"
            : "border-line-strong bg-ink-2"
        )}
      >
        <span className="h-2.5 w-2.5 bg-accent rounded-[1px]" />
        <span
          className={cn(
            "absolute -top-[1px] -right-[1px] h-1.5 w-1.5 border-t border-r",
            variant === "paper" ? "border-paper-ink/60" : "border-accent-2"
          )}
        />
      </span>
      <span
        className={cn(
          "font-display font-bold tracking-[-0.03em] leading-none",
          size === "sm" ? "text-base" : "text-lg",
          variant === "paper" ? "text-paper-ink" : "text-text"
        )}
      >
        Source<span className={variant === "paper" ? "text-accent-paper" : "text-accent"}>In</span>
        India
      </span>
    </span>
  );

  if (!href) {
    return inner;
  }

  return (
    <Link
      href={href}
      aria-label="SourceInIndia home"
      className="inline-flex items-center rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {inner}
    </Link>
  );
}

