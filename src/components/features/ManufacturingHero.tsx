"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Crosshair } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import type { CategorySlug } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";

type InspectionPoint = {
  code: string;
  name: string;
  family: string;
  spec: string;
  slug: CategorySlug;
  x: number;
  y: number;
};

const points: InspectionPoint[] = [
  {
    code: "A",
    name: "Helical gearset",
    family: "Power transmission",
    spec: "Case-carburised & profile-ground flanks",
    slug: "power-transmission",
    x: 64,
    y: 25,
  },
  {
    code: "B",
    name: "Cast housing",
    family: "Castings & forgings",
    spec: "SG iron / cast steel · Pattern to machined bores",
    slug: "castings-forgings",
    x: 54,
    y: 67,
  },
  {
    code: "C",
    name: "Output shaft",
    family: "Precision machining",
    spec: "Alloy bar / forging · Ground journals & splines",
    slug: "precision-machining",
    x: 89,
    y: 45,
  },
];

export function ManufacturingHero() {
  const [active, setActive] = useState(0);
  const point = points[active];

  function step(direction: number) {
    setActive((current) => (current + direction + points.length) % points.length);
  }

  return (
    <section className="manufacturing-hero" aria-labelledby="home-title">
      <div className="hero-message surface-paper">
        <p className="eyebrow">
          <span className="datum" />
          Industrial sourcing &amp; engineering
        </p>
        <h1 id="home-title">
          <span className="type-mask">
            <span>Built to print.</span>
          </span>{" "}
          <em className="type-mask">
            <span>Sourced in India.</span>
          </em>
        </h1>
        <p className="hero-intro">
          A sourcing partner on the ground in India for custom castings, machined parts and
          industrial assemblies.
        </p>
        <div className="hero-actions">
          <ButtonLink href="/submit-rfq" surface="paper" size="lg">
            Start an RFQ <ArrowRight size={17} aria-hidden="true" />
          </ButtonLink>
          <Link href="/what-we-source" className="text-link">
            Explore components <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <div className="assembly-stage">
        <div
          className="assembly-photo"
          data-protected-image={IMAGE_PROTECTION_ENABLED ? "true" : undefined}
        >
          <div className="assembly-plate">
            <Image
              src="/images/open-drive-assembly.jpg"
              alt="Open industrial gearbox with meshing steel gears, a cast housing and a splined output shaft"
              fill
              sizes="(max-width: 820px) 100vw, 65vw"
              preload
            />
            {points.map((part, i) => (
              <div
                className={`part-location location-${i}`}
                data-selected={active === i}
                key={part.slug}
                style={{ left: `${part.x}%`, top: `${part.y}%` }}
              >
                <button
                  type="button"
                  className="part-pin"
                  onClick={() => setActive(i)}
                  aria-pressed={active === i}
                  aria-label={`Inspect ${part.code}: ${part.name} (${part.family})`}
                  aria-controls="assembly-readout"
                >
                  <span className="part-pin-core" aria-hidden="true">
                    {part.code}
                  </span>
                </button>
                {active === i && (
                  <span className="part-annotation" aria-hidden="true">
                    <b>{part.code}</b> {part.name}
                  </span>
                )}
              </div>
            ))}
          </div>
          <span className="assembly-name">
            <Crosshair size={14} aria-hidden="true" /> Industrial gearbox
          </span>
          {IMAGE_PROTECTION_ENABLED ? (
            <span className="image-watermark-layer hero-watermark" aria-hidden="true">
              <span className="image-watermark-badge">{IMAGE_WATERMARK_TEXT}</span>
            </span>
          ) : null}
        </div>
        <div
          className="specimen-picker"
          role="group"
          aria-label="Inspect gearbox components"
          style={{
            "--inspection-index": active,
            "--inspection-count": points.length,
          } as CSSProperties}
        >
          <div
            id="assembly-readout"
            className="specimen-detail"
            aria-live="polite"
            aria-atomic="true"
          >
            <Link key={point.slug} href={`/what-we-source/${point.slug}`}>
              <small>
                {point.code} · {point.family}
              </small>
              <strong>{point.name}</strong>
              <span className="specimen-spec">{point.spec}</span>
            </Link>
          </div>
          <Link
            className="quote-part"
            href={`/submit-rfq?category=${point.slug}`}
            aria-label={`Quote this family: ${point.family}`}
          >
            Quote this family <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
          <div className="specimen-controls">
            <button type="button" aria-label="Previous component" onClick={() => step(-1)}>
              <ChevronLeft size={17} />
            </button>
            <span aria-hidden="true">0{active + 1} / 03</span>
            <button type="button" aria-label="Next component" onClick={() => step(1)}>
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
