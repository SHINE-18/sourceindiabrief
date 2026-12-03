"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Pause, Play, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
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

export function ManufacturingHero({ onFamily }: { onFamily: (slug: CategorySlug) => void }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inspecting, setInspecting] = useState(false);
  const marker = useRef<HTMLButtonElement | null>(null);
  const video = useRef<HTMLVideoElement>(null);
  const part = parts[active];

  useEffect(() => {
    const film = video.current;
    if (!film) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    function syncPlayback() {
      if (!film) return;
      if (motion.matches || inspecting || paused || !visible || document.hidden) {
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
  }, [paused, inspecting]);

  function closeInspection() {
    setInspecting(false);
    marker.current?.focus({ preventScroll: true });
  }

  return (
    <section
      className="assembly"
      data-inspecting={inspecting || undefined}
      id="top"
      aria-labelledby="hero-heading"
    >
      <div className="hero-stage">
        <div
          className="assembly-image"
          data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
        >
          <div className="assembly-plane">
            <picture>
              <source media="(max-width: 700px)" srcSet="/images/hero/drive-assembly-small.webp" />
              <Image
                className="assembly-photo"
                src="/images/hero/drive-assembly.webp"
                width={1672}
                height={941}
                alt="Steel drive gear and cast bearing housing on the factory floor"
                fetchPriority="high"
                loading="eager"
              />
            </picture>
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
                    setInspecting(true);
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
        <div className="brand-position">
          <Logo />
        </div>
        <div className="hero-copy">
          <p className="eyebrow">Industrial sourcing partner</p>
          <h1 id="hero-heading">
            Your drawing.
            <br />
            Made in India.
          </h1>
          <p className="hero-intro">
            Castings, machined parts and complete equipment, sourced to your specifications. One
            team from supplier qualification to inspection.
          </p>
          <div className="hero-actions">
            <a className="button button-brass" href="#rfq">
              Submit RFQ
            </a>
            <a className="line-link" href="#source">
              Explore components
            </a>
          </div>
        </div>
        <div className="inspection-hint">
          <span>
            {inspecting
              ? "Inspecting the " + part.name.toLowerCase()
              : "Select a marker to inspect the assembly"}
          </span>
          <button
            type="button"
            aria-label={paused || inspecting ? "Play assembly film" : "Pause assembly film"}
            onClick={() => {
              if (inspecting) {
                setInspecting(false);
                setPaused(false);
              } else setPaused(!paused);
            }}
          >
            {paused || inspecting ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
      <div className="readout">
        <div className="readout-inner wrap" id="part-note" aria-live="polite" aria-atomic="true">
          {inspecting && (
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
          )}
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
            {inspecting && (
              <Link className="line-link" href={`/what-we-source/${part.slug}`}>
                View family specifications
              </Link>
            )}
          </div>
          {inspecting && (
            <button
              type="button"
              className="close-inspection"
              onClick={closeInspection}
              aria-label="Close inspection"
            >
              <X size={18} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
