"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

export interface HeroSlide {
  src: string;
  alt: string;
  label: string;
  width: number;
  height: number;
  objectPosition?: string;
}

const SLIDES: HeroSlide[] = [
  {
    src: "/images/hero/hero-people.webp",
    alt: "A manufacturing professional looking across a sunlit factory hall",
    label: "Manufacturing",
    width: 1774,
    height: 887,
    objectPosition: "72% center",
  },
  {
    src: "/images/hero/hero-collaboration.webp",
    alt: "Two colleagues reviewing a drawing together",
    label: "Collaboration",
    width: 1774,
    height: 887,
    objectPosition: "72% center",
  },
  {
    src: "/images/hero/hero-global.webp",
    alt: "A container ship at a port at sunset",
    label: "Global supply",
    width: 1774,
    height: 887,
    objectPosition: "75% center",
  },
];

export function HeroSlideshow() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const step = (dir: number) => {
    setPaused(true);
    setActive((current) => (current + dir + SLIDES.length) % SLIDES.length);
  };

  const currentSlide = SLIDES[active];

  return (
    <div
      className="welder-photo hero-slideshow"
      data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {SLIDES.map((slide, index) => {
        const isActive = index === active;
        return (
          <figure
            key={slide.src}
            className="hero-slide-item"
            data-active={isActive ? "true" : "false"}
            aria-hidden={!isActive}
          >
            <Image
              src={slide.src}
              width={slide.width}
              height={slide.height}
              alt={isActive ? slide.alt : ""}
              fetchPriority={index === 0 ? "high" : "auto"}
              loading={index === 0 ? "eager" : "lazy"}
              sizes="(max-width: 700px) 100vw, 65vw"
              style={{ objectPosition: slide.objectPosition }}
            />
          </figure>
        );
      })}

      <div className="hero-slide-controls" role="region" aria-label="Hero showcase slideshow">
        <span className="hero-slide-caption" aria-live="polite">
          <b>0{active + 1} / 0{SLIDES.length}</b> · {currentSlide.label}
        </span>
        <div className="hero-slide-nav">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous hero photo"
            className="hero-slide-btn"
          >
            <ChevronLeft size={16} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next hero photo"
            className="hero-slide-btn"
          >
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

