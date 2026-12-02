"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SmartImageView } from "@/components/blueprint/SmartImageView";
import type { CategorySlug, ImageAsset } from "@/content/types";

export interface ResolvedGalleryItem extends ImageAsset {
  hasAsset: boolean;
}

interface GalleryLightboxProps {
  items: ResolvedGalleryItem[];
  categorySlug: CategorySlug;
  categoryTitle: string;
}

export function GalleryLightbox({
  items,
  categorySlug,
  categoryTitle,
}: GalleryLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      else if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item, idx) => (
          <figure key={item.src} className="group space-y-2.5">
            <div className="relative">
              <SmartImageView
                src={item.src}
                hasAsset={item.hasAsset}
                alt={item.alt}
                width={item.width}
                height={item.height}
                aspectRatio={item.aspectRatio ?? "4/3"}
                partCode={item.partCode}
                categorySlug={categorySlug}
                shotBrief={item.shotBrief}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${categoryTitle} image: ${item.alt}`}
                className="absolute inset-0 z-20 rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-[2px] border border-line-strong bg-ink/85 text-accent-2 transition-colors group-hover:border-accent group-hover:text-accent"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>
              </button>
            </div>
            <figcaption className="flex items-baseline justify-between gap-3 text-xs text-paper-steel">
              <span>{item.shotBrief}</span>
              <span className="font-mono text-[10px] text-accent-paper shrink-0">
                {item.partCode}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>

      {activeItem !== null && activeIndex !== null ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${categoryTitle} gallery lightbox`}
          className="fixed inset-0 z-50 text-text flex items-center justify-center bg-ink/95 p-4 sm:p-8 backdrop-blur-md"
        >
          <div className="relative w-full max-w-4xl rounded-[4px] border border-line-strong bg-ink-2 p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-3">
              <div className="font-mono text-xs text-accent-2">
                {activeItem.partCode} · {activeIndex + 1} / {items.length}
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line-strong bg-ink text-text hover:border-accent cursor-pointer"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            </div>

            <SmartImageView
              src={activeItem.src}
              hasAsset={activeItem.hasAsset}
              alt={activeItem.alt}
              width={activeItem.width}
              height={activeItem.height}
              aspectRatio={activeItem.aspectRatio ?? "4/3"}
              partCode={activeItem.partCode}
              categorySlug={categorySlug}
              shotBrief={activeItem.shotBrief}
              sizes="90vw"
            />

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-steel">{activeItem.alt}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex - 1 + items.length) % items.length)
                  }
                  aria-label="Previous image"
                  className="inline-flex h-10 items-center gap-1 rounded-[4px] border border-line-strong bg-ink px-3 font-mono text-xs text-text hover:border-accent-2 cursor-pointer"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  Prev
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                  aria-label="Next image"
                  className="inline-flex h-10 items-center gap-1 rounded-[4px] border border-line-strong bg-ink px-3 font-mono text-xs text-text hover:border-accent-2 cursor-pointer"
                >
                  Next
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

