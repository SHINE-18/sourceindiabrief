"use client";

import Image from "next/image";
import { ViewTransition, useState } from "react";
import type { CategorySlug, ImageAsset } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";

type Props = {
  slug: CategorySlug;
  image: ImageAsset;
  detail: { title: string; note: string; position: string };
  products: string[];
};

export function FamilySpecimen({ slug, image, products }: Props) {
  const [drawing, setDrawing] = useState(50);
  const compare = slug === "castings-forgings";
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
              alt={image.alt}
              width={image.width}
              height={image.height}
              loading="eager"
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
          {IMAGE_PROTECTION_ENABLED && (
            <span className="specimen-credit" aria-hidden="true">
              {IMAGE_WATERMARK_TEXT}
            </span>
          )}
        </figure>
      </ViewTransition>
      <aside className="specimen-scope">
        <p className="specimen-scope-label">Component scope</p>
        <h2>What we source in this family</h2>
        <ul>{products.map((product, index) => <li key={product}><span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span><span>{product}</span></li>)}</ul>
      </aside>
    </div>
  );
}
