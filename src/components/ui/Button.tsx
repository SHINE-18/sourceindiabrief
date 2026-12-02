import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonSurface = "dark" | "paper";

interface SharedButtonOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  surface?: ButtonSurface;
  className?: string;
  children?: ReactNode;
}

export function getButtonClasses({
  variant = "primary",
  size = "md",
  surface = "dark",
  className,
}: Omit<SharedButtonOptions, "children">): string {
  const base =
    "site-button inline-flex items-center justify-center gap-2 font-display font-semibold tracking-[-0.01em] rounded-[3px] border transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap";

  const sizeClasses: Record<ButtonSize, string> = {
    sm: "min-h-11 px-3.5 py-2 text-sm",
    md: "min-h-11 px-5 py-2.5 text-sm",
    lg: "min-h-12 px-6 py-3 text-base",
  };

  const variantClasses: Record<ButtonVariant, string> = {
    primary:
      surface === "paper"
        ? "bg-ink text-text border-ink hover:bg-ink-3 hover:border-ink-3"
        : "bg-accent text-ink border-accent hover:bg-accent-hover hover:border-accent-hover",
    secondary:
      surface === "paper"
        ? "bg-transparent text-paper-ink border-paper-ink/40 hover:bg-paper-2 hover:border-paper-ink"
        : "bg-transparent text-accent-2 border-accent-2/70 hover:bg-accent-2/12 hover:border-accent-2",
    ghost:
      surface === "paper"
        ? "bg-transparent text-paper-ink border-line-paper hover:bg-paper-2"
        : "bg-transparent text-text border-line hover:bg-ink-3 hover:border-line-strong",
  };

  return cn(base, sizeClasses[size], variantClasses[variant], className);
}

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & SharedButtonOptions;

export function Button({
  variant = "primary",
  size = "md",
  surface = "dark",
  className,
  type = "button",
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={getButtonClasses({ variant, size, surface, className })}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface ButtonLinkProps
  extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href">,
    SharedButtonOptions {
  href: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  surface = "dark",
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={getButtonClasses({ variant, size, surface, className })}
      {...rest}
    >
      {children}
    </Link>
  );
}
