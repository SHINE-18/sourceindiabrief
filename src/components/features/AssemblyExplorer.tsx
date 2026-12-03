"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play, Plus, X } from "lucide-react";
import type { CategorySlug } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";

const parts = [
  {
    mark: "A",
    pin: "gear",
    name: "Drive gear",
    family: "Power Transmission",
    slug: "power-transmission",
    note: "The teeth transmit torque to the mating gear. Tooth profile and bore fit belong on the drawing.",
  },
  {
    mark: "B",
    pin: "housing",
    name: "Cast housing",
    family: "Castings & Forgings",
    slug: "castings-forgings",
    note: "The housing supports the bearing. Specify the casting grade and the faces that need machining.",
  },
  {
    mark: "C",
    pin: "bore",
    name: "Machined bore",
    family: "Precision Machining",
    slug: "precision-machining",
    note: "The bore locates the bearing. Its diameter, fit and surface finish are critical quotation inputs.",
  },
] as const;

export function AssemblyExplorer({ onFamily }: { onFamily: (slug: CategorySlug) => void }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const marker = useRef<HTMLButtonElement | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const part = active === null ? null : parts[active];

  useEffect(() => {
    const film = video.current;
    if (!expanded || !film) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function syncPlayback() {
      if (!film) return;
      if (motion.matches || active !== null || paused || !visible || document.hidden) {
        film.pause();
      } else {
        if (!film.hasAttribute("src")) film.src = "/images/hero/drive-assembly.mp4";
        void film.play().catch(() => {});
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(film);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      film.pause();
    };
  }, [paused, active, expanded]);

  function closeInspection() {
    setActive(null);
    marker.current?.focus({ preventScroll: true });
  }

  return (
    <details
      className="assembly"
      id="drive-assembly"
      data-inspecting={part ? true : undefined}
      onToggle={(event) => {
        const open = event.currentTarget.open;
        setExpanded(open);
        if (!open) {
          setActive(null);
          setPaused(false);
        }
      }}
    >
      <summary className="assembly-invitation">
        <h2 className="wrap assembly-invitation-inner">
          <span className="assembly-teaser" aria-hidden="true">
            <Image src="/images/open-drive-assembly.jpg" alt="" width={1774} height={887} />
          </span>
          <span className="assembly-invitation-copy">
            Explore the assembly
            <span className="assembly-invitation-note">
              See how the gear, housing and machined bore fit together.
            </span>
          </span>
          <span className="assembly-toggle" aria-hidden="true">
            <Plus size={23} strokeWidth={1.4} />
          </span>
        </h2>
      </summary>
      <noscript>
        <Link className="assembly-fallback wrap" href="/what-we-source">
          Browse the component families
        </Link>
      </noscript>
      {expanded && (
        <>
          <div className="assembly-view">
            <div
              className="assembly-image"
              data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
            >
              <div className="assembly-plane">
                <Image
                  className="assembly-photo"
                  src="/images/open-drive-assembly.jpg"
                  width={1774}
                  height={887}
                  alt="Steel drive gear and cast bearing housing on the factory floor"
                  loading="eager"
                />
                <video
                  ref={video}
                  className="assembly-video"
                  muted
                  loop
                  playsInline
                  preload="none"
                  aria-hidden="true"
                />
                <div role="group" aria-label="Inspect a part of the drive assembly">
                  {parts.map((item, i) => (
                    <button
                      key={item.slug}
                      type="button"
                      className={`part-pin ${item.pin}-pin`}
                      aria-label={`Inspect the ${item.name.toLowerCase()}`}
                      aria-pressed={i === active}
                      aria-controls="part-note"
                      onClick={(event) => {
                        marker.current = event.currentTarget;
                        setActive(i);
                      }}
                    >
                      <span className="pin-id">{item.mark}</span>
                      <span className="pin-label">{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
              {IMAGE_PROTECTION_ENABLED && (
                <span className="photo-credit" aria-hidden="true">
                  {IMAGE_WATERMARK_TEXT}
                </span>
              )}
            </div>
            <div className="inspection-hint">
              <span>
                {part
                  ? "Inspecting the " + part.name.toLowerCase()
                  : "Select a marker to inspect the assembly"}
              </span>
              <button
                type="button"
                aria-label={paused || part ? "Play assembly film" : "Pause assembly film"}
                onClick={() => {
                  if (part) {
                    setActive(null);
                    setPaused(false);
                  } else setPaused(!paused);
                }}
              >
                {paused || part ? <Play size={15} /> : <Pause size={15} />}
              </button>
            </div>
          </div>
          <div id="part-note" aria-live="polite" aria-atomic="true">
            {part && (
              <div className="readout">
                <div className="readout-inner wrap">
                  <figure
                    className={`inspection-photo plate-${part.pin}`}
                    key={part.pin}
                    aria-label={`Close-up of the ${part.name.toLowerCase()}`}
                  >
                    <Image
                      src="/images/hero/drive-assembly.webp"
                      alt={`Enlarged ${part.name.toLowerCase()} from the drive assembly`}
                      width={1672}
                      height={941}
                    />
                  </figure>
                  <div className="readout-part">
                    <span className="part-letter" aria-hidden="true">
                      {part.mark}
                    </span>
                    <div>
                      <span className="micro">Assembly detail</span>
                      <strong>{part.name}</strong>
                    </div>
                  </div>
                  <p key={part.slug}>{part.note}</p>
                  <div className="inspection-links">
                    <a className="line-link" href="#source" onClick={() => onFamily(part.slug)}>
                      {part.family}
                    </a>
                    <Link className="line-link" href={`/what-we-source/${part.slug}`}>
                      View family specifications
                    </Link>
                  </div>
                  <button
                    type="button"
                    className="close-inspection"
                    onClick={closeInspection}
                    aria-label="Close inspection"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </details>
  );
}
