import { cn } from "@/lib/cn";

export interface BlueprintGridProps {
  variant?: "dark" | "paper";
  className?: string;
}

/**
 * Renders the 24px minor / 120px major Blueprint drafting grid via pure CSS gradients.
 */
export function BlueprintGrid({ variant = "dark", className }: BlueprintGridProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0",
        variant === "dark" ? "blueprint-grid-dark opacity-70" : "blueprint-grid-paper opacity-80",
        className
      )}
    />
  );
}

