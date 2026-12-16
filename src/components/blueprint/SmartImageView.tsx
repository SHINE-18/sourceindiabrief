import Image from "next/image";
import { cn } from "@/lib/cn";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";
import type { CategorySlug } from "@/content/types";
import { CornerMarks } from "./CornerMarks";
import { SectionCut } from "./SectionCut";

export interface SmartImageViewProps {
  src: string;
  hasAsset: boolean;
  onImageError?: () => void;
  alt: string;
  width: number;
  height: number;
  aspectRatio?: "3/2" | "4/3" | "16/9" | "1/1";
  partCode?: string;
  categorySlug?: CategorySlug | "hero" | "process" | "general";
  shotBrief?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  showCornerMarks?: boolean;
  showSectionCut?: boolean;
  tone?: "dark" | "paper";
}

function getAspectClass(aspectRatio?: "3/2" | "4/3" | "16/9" | "1/1"): string {
  switch (aspectRatio) {
    case "4/3":
      return "aspect-[4/3]";
    case "16/9":
      return "aspect-[16/9]";
    case "1/1":
      return "aspect-square";
    case "3/2":
    default:
      return "aspect-[3/2]";
  }
}

function CategoryBlueprintGlyph({
  categorySlug,
  strokeClass,
  accentClass,
}: {
  categorySlug?: CategorySlug | "hero" | "process" | "general";
  strokeClass: string;
  accentClass: string;
}) {
  switch (categorySlug) {
    case "castings-forgings":
      return (
        <g>
          {/* Tapered cast housing / stepped forging profile */}
          <path
            d="M190 190 L230 130 L370 130 L410 190 L410 245 L350 245 L350 270 L250 270 L250 245 L190 245 Z"
            fill="none"
            className={strokeClass}
            strokeWidth="1.6"
          />
          <circle cx="300" cy="188" r="28" fill="none" className={accentClass} strokeWidth="1.6" />
          <circle cx="300" cy="188" r="14" fill="none" className={strokeClass} strokeWidth="1.2" strokeDasharray="4 3" />
          <line x1="250" y1="216" x2="350" y2="216" className={strokeClass} strokeWidth="1" strokeDasharray="5 4" />
        </g>
      );
    case "precision-machining":
      return (
        <g>
          {/* Stepped precision shaft with tolerance callout */}
          <rect x="165" y="180" width="55" height="40" fill="none" className={strokeClass} strokeWidth="1.5" />
          <rect x="220" y="160" width="95" height="80" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="315" y="148" width="70" height="104" fill="none" className={accentClass} strokeWidth="1.6" />
          <rect x="385" y="176" width="50" height="48" fill="none" className={strokeClass} strokeWidth="1.5" />
          <line x1="145" y1="200" x2="455" y2="200" className={accentClass} strokeWidth="1" strokeDasharray="8 4 2 4" />
        </g>
      );
    case "engineered-fabrications":
      return (
        <g>
          {/* Welded structural truss / gusseted frame */}
          <rect x="170" y="140" width="260" height="120" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="190" y="160" width="220" height="80" fill="none" className={strokeClass} strokeWidth="1.2" />
          <line x1="190" y1="160" x2="300" y2="240" className={accentClass} strokeWidth="1.4" />
          <line x1="300" y1="160" x2="410" y2="240" className={accentClass} strokeWidth="1.4" />
          <line x1="300" y1="140" x2="300" y2="260" className={strokeClass} strokeWidth="1.4" />
        </g>
      );
    case "hydraulics-pneumatics":
      return (
        <g>
          {/* Hydraulic cylinder barrel, piston & rod */}
          <rect x="175" y="166" width="170" height="68" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="260" y="172" width="16" height="56" fill="none" className={accentClass} strokeWidth="1.5" />
          <rect x="276" y="188" width="150" height="24" fill="none" className={strokeClass} strokeWidth="1.5" />
          <circle cx="436" cy="200" r="14" fill="none" className={accentClass} strokeWidth="1.5" />
          <circle cx="162" cy="200" r="12" fill="none" className={strokeClass} strokeWidth="1.5" />
        </g>
      );
    case "power-transmission":
      return (
        <g>
          {/* Meshing gear pair */}
          <circle cx="265" cy="200" r="52" fill="none" className={strokeClass} strokeWidth="1.6" />
          <circle cx="265" cy="200" r="36" fill="none" className={accentClass} strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="265" cy="200" r="14" fill="none" className={strokeClass} strokeWidth="1.5" />
          <circle cx="355" cy="200" r="36" fill="none" className={strokeClass} strokeWidth="1.6" />
          <circle cx="355" cy="200" r="22" fill="none" className={accentClass} strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx="355" cy="200" r="10" fill="none" className={strokeClass} strokeWidth="1.5" />
        </g>
      );
    case "wear-consumables":
      return (
        <g>
          {/* Corrugated jaw liner / wear plate profile */}
          <path
            d="M190 140 L410 140 L410 250 L375 268 L350 245 L325 268 L300 245 L275 268 L250 245 L225 268 L190 250 Z"
            fill="none"
            className={strokeClass}
            strokeWidth="1.6"
          />
          <circle cx="245" cy="175" r="8" fill="none" className={accentClass} strokeWidth="1.5" />
          <circle cx="355" cy="175" r="8" fill="none" className={accentClass} strokeWidth="1.5" />
        </g>
      );
    case "electrical-automation":
      return (
        <g>
          {/* Control cabinet schematic / terminal rails */}
          <rect x="200" y="135" width="200" height="130" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="220" y="155" width="68" height="42" fill="none" className={accentClass} strokeWidth="1.4" />
          <rect x="312" y="155" width="68" height="42" fill="none" className={strokeClass} strokeWidth="1.4" />
          <line x1="220" y1="222" x2="380" y2="222" className={strokeClass} strokeWidth="1.4" />
          <line x1="220" y1="240" x2="380" y2="240" className={accentClass} strokeWidth="1.2" strokeDasharray="6 4" />
        </g>
      );
    case "complete-equipment":
    default:
      return (
        <g>
          {/* Modular industrial skid + drive assembly schematic */}
          <rect x="165" y="226" width="270" height="22" fill="none" className={strokeClass} strokeWidth="1.6" />
          <rect x="188" y="162" width="110" height="64" fill="none" className={strokeClass} strokeWidth="1.6" />
          <path d="M318 145 L412 145 L395 226 L318 226 Z" fill="none" className={accentClass} strokeWidth="1.6" />
          <circle cx="243" cy="194" r="18" fill="none" className={accentClass} strokeWidth="1.4" />
        </g>
      );
  }
}

/**
 * Shared client-safe media renderer. Renders `next/image` when a real asset exists on disk,
 * or renders a precision Blueprint SVG drafting plate in the exact aspect ratio.
 */
export function SmartImageView({
  src,
  hasAsset,
  onImageError,
  alt,
  width,
  height,
  aspectRatio = "3/2",
  partCode = "SII-DWG-001",
  categorySlug = "general",
  shotBrief,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className,
  showCornerMarks = true,
  showSectionCut = false,
  tone = "dark",
}: SmartImageViewProps) {
  const aspectClass = getAspectClass(aspectRatio);
  const strokeClass = tone === "paper" ? "stroke-paper-ink/75" : "stroke-text/80";
  const accentClass = tone === "paper" ? "stroke-accent-paper" : "stroke-accent-2";
  const gridColor = tone === "paper" ? "rgba(16,24,40,0.08)" : "rgba(120,160,220,0.12)";
  const crossColor = tone === "paper" ? "rgba(16,24,40,0.22)" : "rgba(79,195,247,0.3)";

  return (
    <div
      data-protected-image={IMAGE_PROTECTION_ENABLED ? "true" : undefined}
      className={cn(
        "relative w-full overflow-hidden rounded-[2px] border",
        aspectClass,
        tone === "paper"
          ? "bg-paper-2 border-line-paper"
          : "bg-ink-2 border-line",
        className
      )}
    >
      {hasAsset ? (
        <>
          <Image
            src={src}
            onError={onImageError}
            alt={alt}
            width={width}
            height={height}
            sizes={sizes}
            preload={priority}
            className="h-full w-full object-cover blueprint-photo-grade"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-ink/20"
          />
          {IMAGE_PROTECTION_ENABLED ? (
            <div aria-hidden="true" className="image-watermark-layer">
              <span className="image-watermark-badge">{IMAGE_WATERMARK_TEXT}</span>
            </div>
          ) : null}
        </>
      ) : (
        <div className="relative h-full w-full">
          <svg
            role="img"
            aria-label={alt}
            viewBox="0 0 600 400"
            preserveAspectRatio="xMidYMid slice"
            className="h-full w-full block"
          >
            <defs>
              <pattern
                id={`bp-grid-${partCode.replace(/[^a-zA-Z0-9_-]/g, "")}`}
                width="24"
                height="24"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 24 0 L 0 0 0 24"
                  fill="none"
                  stroke={gridColor}
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect
              width="600"
              height="400"
              fill={`url(#bp-grid-${partCode.replace(/[^a-zA-Z0-9_-]/g, "")})`}
            />

            {/* Center crosshairs and datum reticle */}
            <line x1="300" y1="24" x2="300" y2="376" stroke={crossColor} strokeWidth="0.9" strokeDasharray="4 6" />
            <line x1="24" y1="200" x2="576" y2="200" stroke={crossColor} strokeWidth="0.9" strokeDasharray="4 6" />
            <circle cx="300" cy="200" r="108" fill="none" stroke={crossColor} strokeWidth="0.9" />

            {/* Dimension margin rule */}
            <rect
              x="16"
              y="16"
              width="568"
              height="368"
              fill="none"
              stroke={crossColor}
              strokeWidth="0.9"
            />

            <CategoryBlueprintGlyph
              categorySlug={categorySlug}
              strokeClass={strokeClass}
              accentClass={accentClass}
            />
          </svg>

          {/* Top-left part tag + top-right aspect spec */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2"
          >
            <span
              className={cn(
                "inline-flex items-center gap-1.5 rounded-[2px] border px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em]",
                tone === "paper"
                  ? "border-line-paper bg-paper/90 text-paper-ink"
                  : "border-line-strong bg-ink/85 text-accent-2"
              )}
            >
              <span className="h-1.5 w-1.5 bg-accent" />
              {partCode}
            </span>
            <span
              className={cn(
                "rounded-[2px] border px-1.5 py-0.5 font-mono text-[10px] tracking-[0.08em]",
                tone === "paper"
                  ? "border-line-paper bg-paper/90 text-paper-steel"
                  : "border-line bg-ink/85 text-steel"
              )}
            >
              {width}×{height} · {aspectRatio.replace("/", ":")}
            </span>
          </div>

          {shotBrief ? (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-3 left-3 right-12"
            >
              <p
                className={cn(
                  "truncate rounded-[2px] border px-2 py-1 font-mono text-[10px] tracking-[0.06em]",
                  tone === "paper"
                    ? "border-line-paper bg-paper/90 text-paper-steel"
                    : "border-line bg-ink/85 text-steel"
                )}
              >
                REF: {shotBrief}
              </p>
            </div>
          ) : null}
        </div>
      )}

      {showCornerMarks ? (
        <CornerMarks tone={tone === "paper" ? "paper" : "cyan"} size="md" />
      ) : null}
      {showSectionCut ? <SectionCut variant="corner" /> : null}
    </div>
  );
}
