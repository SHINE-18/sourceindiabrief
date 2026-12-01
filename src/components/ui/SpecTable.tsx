import { cn } from "@/lib/cn";

export interface SpecTableRow {
  label: string;
  spec: string;
  notes?: string;
}

export interface SpecTableProps {
  columns: [string, string] | [string, string, string];
  rows: SpecTableRow[];
  caption?: string;
  footnote?: string;
  variant?: "dark" | "paper";
  className?: string;
}

/**
 * Mono ruled specification table for material grades, engineering tolerances, and test checklists.
 */
export function SpecTable({
  columns,
  rows,
  caption,
  footnote,
  variant = "dark",
  className,
}: SpecTableProps) {
  const hasNotes = columns.length === 3;
  const isPaper = variant === "paper";

  return (
    <div className={cn("w-full", isPaper && "surface-paper", className)}>
      <div
        className={cn(
          "overflow-x-auto rounded-[4px] border",
          isPaper ? "border-line-paper bg-paper" : "border-line-strong bg-ink-2"
        )}
      >
        <table className="w-full border-collapse text-left">
          {caption ? (
            <caption
              className={cn(
                "px-4 py-2.5 text-left font-mono text-[11px] uppercase tracking-[0.12em] border-b",
                isPaper
                  ? "border-line-paper bg-paper-2 text-paper-steel"
                  : "border-line bg-ink-3 text-steel"
              )}
            >
              {caption}
            </caption>
          ) : null}
          <thead>
            <tr
              className={cn(
                "border-b font-mono text-[11px] uppercase tracking-[0.1em]",
                isPaper
                  ? "border-line-paper bg-paper-2/60 text-paper-ink"
                  : "border-line-strong bg-ink-3/70 text-accent-2"
              )}
            >
              <th scope="col" className="px-4 py-3 font-medium">
                {columns[0]}
              </th>
              <th scope="col" className="px-4 py-3 font-medium">
                {columns[1]}
              </th>
              {hasNotes ? (
                <th scope="col" className="px-4 py-3 font-medium">
                  {columns[2]}
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody
            className={cn(
              "divide-y text-sm",
              isPaper ? "divide-line-paper text-paper-ink" : "divide-line text-text"
            )}
          >
            {rows.map((row) => (
              <tr
                key={`${row.label}-${row.spec}`}
                className={cn(
                  isPaper ? "hover:bg-paper-2/50" : "hover:bg-ink-3/45"
                )}
              >
                <td className="px-4 py-3 font-medium align-top">{row.label}</td>
                <td
                  className={cn(
                    "px-4 py-3 font-mono text-[13px] align-top",
                    isPaper ? "text-paper-ink" : "text-accent-2"
                  )}
                >
                  {row.spec}
                </td>
                {hasNotes ? (
                  <td
                    className={cn(
                      "px-4 py-3 align-top text-sm",
                      isPaper ? "text-paper-steel" : "text-steel"
                    )}
                  >
                    {row.notes ?? "—"}
                  </td>
                ) : null}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {footnote ? (
        <p
          className={cn(
            "mt-2.5 font-mono text-xs",
            isPaper ? "text-paper-steel" : "text-steel"
          )}
        >
          {footnote}
        </p>
      ) : null}
    </div>
  );
}

