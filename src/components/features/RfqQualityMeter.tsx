import { CheckCircle2, Circle, Gauge } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";

export interface RfqQualityMeterProps {
  hasDrawingOrNda: boolean;
  hasQuantity: boolean;
  hasMaterial: boolean;
  hasDestination: boolean;
  hasDeadline: boolean;
}

export function RfqQualityMeter({
  hasDrawingOrNda,
  hasQuantity,
  hasMaterial,
  hasDestination,
  hasDeadline,
}: RfqQualityMeterProps) {
  const checks = [
    { label: "Drawing attached (or NDA requested)", done: hasDrawingOrNda },
    { label: "First-order quantity", done: hasQuantity },
    { label: "Material specification", done: hasMaterial },
    { label: "Destination country", done: hasDestination },
    { label: "Target required-by date", done: hasDeadline },
  ];

  const completed = checks.filter((c) => c.done).length;
  const percent = Math.round((completed / checks.length) * 100);

  return (
    <Card variant="raised" cornerMarks className="p-6 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
          <Gauge aria-hidden="true" className="h-4 w-4 text-accent" />
          <span>RFQ Completeness</span>
        </div>
        <span className="font-mono text-xs font-semibold text-text">{percent}%</span>
      </div>

      <div
        aria-hidden="true"
        className="h-1.5 w-full overflow-hidden rounded-[2px] bg-ink border border-line"
      >
        <div
          className="h-full bg-accent transition-all duration-200"
          style={{ width: `${percent}%` }}
        />
      </div>

      <p className="text-xs font-medium text-accent-2">Complete RFQs are quoted faster</p>

      <ul className="space-y-2.5 text-xs">
        {checks.map((item) => (
          <li
            key={item.label}
            className={cn(
              "flex items-center gap-2.5",
              item.done ? "text-text" : "text-steel"
            )}
          >
            {item.done ? (
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400" />
            ) : (
              <Circle aria-hidden="true" className="h-4 w-4 shrink-0 text-steel/50" />
            )}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <p className="border-t border-line pt-3 text-[11px] leading-relaxed text-steel">
        This meter is informational only—you can still submit if a field or drawing is pending
        confirmation.
      </p>
    </Card>
  );
}

