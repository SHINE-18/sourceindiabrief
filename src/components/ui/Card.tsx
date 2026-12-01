import type { HTMLAttributes, ReactNode } from "react";
import { CornerMarks } from "@/components/blueprint/CornerMarks";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "dark" | "raised" | "paper";
  cornerMarks?: boolean;
  hoverable?: boolean;
  children: ReactNode;
}

export function Card({
  variant = "dark",
  cornerMarks = false,
  hoverable = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        "relative rounded-[4px] border p-6",
        variant === "dark" && "bg-ink-2 border-line text-text",
        variant === "raised" && "bg-ink-3 border-line-strong text-text",
        variant === "paper" && "bg-paper border-line-paper text-paper-ink surface-paper",
        hoverable &&
          (variant === "paper"
            ? "transition-colors duration-150 hover:border-paper-ink/40"
            : "transition-colors duration-150 hover:border-accent-2/50"),
        className
      )}
      {...rest}
    >
      {cornerMarks ? (
        <CornerMarks tone={variant === "paper" ? "paper" : "subtle"} size="sm" />
      ) : null}
      {children}
    </div>
  );
}

