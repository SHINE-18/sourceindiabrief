"use client";

import Image from "next/image";
import { ViewTransition, useState } from "react";
import type { CategorySlug, ImageAsset } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";

type Props = {
  slug: CategorySlug;
  image: ImageAsset;
  detail: { title: string; note: string; position: string };
};

export function FamilySpecimen({ slug, image, detail }: Props) {
  const [closeUp, setCloseUp] = useState(false);
  const [drawing, setDrawing] = useState(50);
  const compare = slug === "castings-forgings" && !closeUp;
  return (
    <div className="specimen-inspector">
      <ViewTransition name={`specimen-${slug}`} share="specimen-transfer" default="none">
        <figure
          className="family-specimen"
          data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
        >
          <div className="family-photo-window">
            <Image
              src={image.src}
              alt={closeUp ? detail.title : image.alt}
              width={image.width}
              height={image.height}
              loading="eager"
              className={closeUp ? "specimen-enlarged" : undefined}
              style={{ transformOrigin: detail.position }}
            />
            {compare && (
              <>
                <div
                  className="drawing-overlay"
                  style={{ clipPath: `inset(0 ${100 - drawing}% 0 0)` }}
                >
                  <Image
                    src="/images/shop-floor/housing/drawing.webp"
                    alt="Illustrative housing drawing"
                    width={1128}
                    height={752}
                  />
                </div>
                <span
                  aria-hidden="true"
                  className="drawing-divider"
                  style={{ left: `${drawing}%` }}
                >
                  <b>↔</b>
                </span>
                <input
                  className="drawing-range"
                  type="range"
                  min="0"
                  max="100"
                  value={drawing}
                  aria-label="Drawing coverage"
                  aria-valuetext={`${drawing}% drawing`}
                  onChange={(e) => setDrawing(Number(e.target.value))}
                />
              </>
            )}
          </div>
          <figcaption>
            {closeUp ? detail.title : compare ? "Drawing / finished housing" : image.shotBrief}
          </figcaption>
          {IMAGE_PROTECTION_ENABLED && (
            <span className="specimen-credit" aria-hidden="true">
              {IMAGE_WATERMARK_TEXT}
            </span>
          )}
        </figure>
      </ViewTransition>
      <div className="specimen-toolbar">
        <div>
          <span className="specimen-legend">Illustrative component</span>
          <p aria-live="polite">
            {closeUp
              ? detail.note
              : compare
                ? "Drag across the housing to compare its drawing with the finished part."
                : image.alt}
          </p>
        </div>
        <div className="specimen-switch" role="group" aria-label="Component photograph view">
          <button type="button" aria-pressed={!closeUp} onClick={() => setCloseUp(false)}>
            {slug === "castings-forgings" ? "Compare drawing" : "Full part"}
          </button>
          <button type="button" aria-pressed={closeUp} onClick={() => setCloseUp(true)}>
            Inspect detail
          </button>
        </div>
      </div>
    </div>
  );
}
