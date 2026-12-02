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
    <Card variant="paper" className="p-6 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-base font-semibold text-paper-ink">
          <Gauge aria-hidden="true" className="h-4 w-4 text-accent-paper" />
          <span>RFQ completeness</span>
        </div>
        <span className="text-sm tabular-nums font-semibold text-paper-ink">{percent}%</span>
      </div>

      <div
        aria-hidden="true"
        className="h-1.5 w-full overflow-hidden rounded-[2px] bg-white border border-line-paper"
      >
        <div
          className="h-full bg-accent transition-all duration-200"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ul className="space-y-3 text-sm">
        {checks.map((item) => (
          <li
            key={item.label}
            className={cn(
              "flex items-center gap-2.5",
              item.done ? "text-paper-ink" : "text-paper-steel"
            )}
          >
            {item.done ? (
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-700" />
            ) : (
              <Circle aria-hidden="true" className="h-4 w-4 shrink-0 text-paper-steel/50" />
            )}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>

      <p className="border-t border-line-paper pt-4 text-sm leading-relaxed text-paper-steel">
        You can submit while drawings or specifications are pending confirmation.
      </p>
    </Card>
  );
}
