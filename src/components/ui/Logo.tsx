import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

export interface LogoProps {
  variant?: "dark" | "paper";
  size?: "sm" | "md";
  className?: string;
  href?: string;
  onClick?: () => void;
}

/**
 * Brand wordmark pairing the supplied isometric brand mark with the site wordmark.
 */
export function Logo({
  variant = "dark",
  size = "md",
  className,
  href = "/",
  onClick,
}: LogoProps) {
  const inner = (
    <span className={cn("brand-logo inline-flex items-center gap-2.5 select-none", className)}>
      <span className="brand-logo-mark">
        <Image src="/images/brand-mark.png" alt="" width={40} height={40} className={cn("shrink-0 object-contain", variant === "paper" && "rounded-[3px] bg-ink p-1", size === "sm" ? "h-8 w-8" : "h-10 w-10")} />
      </span>
      <span
        className={cn(
          "brand-logo-text border-l border-accent/70 pl-2.5 font-sans font-semibold uppercase tracking-[0.12em] leading-tight",
          size === "sm" ? "text-xs" : "text-sm",
          variant === "paper" ? "text-paper-ink" : "text-text"
        )}
      >
        Source<br />In India
      </span>
    </span>
  );

  if (!href) {
    return inner;
  }

  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label="SourceInIndia home"
      className="inline-flex items-center rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2"
    >
      {inner}
    </Link>
  );
}
