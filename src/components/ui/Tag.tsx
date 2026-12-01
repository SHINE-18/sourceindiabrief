import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TagProps {
  children: ReactNode;
  href?: string;
  variant?: "dark" | "paper" | "accent";
  className?: string;
}

export function Tag({ children, href, variant = "dark", className }: TagProps) {
  const classes = cn(
    "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors",
    variant === "dark" &&
      "border-line-strong bg-ink-2 text-steel hover:border-accent-2 hover:text-accent-2",
    variant === "paper" &&
      "border-line-paper bg-paper-2 text-paper-ink hover:border-paper-ink/40",
    variant === "accent" &&
      "border-accent/40 bg-accent/15 text-accent",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return <span className={classes}>{children}</span>;
}

