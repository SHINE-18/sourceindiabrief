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
    src: "/images/hero/foundry.webp",
    alt: "Molten metal pouring cleanly from an overhead foundry ladle into sand moulds",
    label: "Foundry & Pour",
    width: 1536,
    height: 864,
    objectPosition: "52% 45%",
  },
  {
    src: "/images/hero/machining.webp",
    alt: "Multi-axis CNC machining turning a precision alloy steel shaft",
    label: "CNC Machining",
    width: 1024,
    height: 1024,
    objectPosition: "50% 42%",
  },
  {
    src: "/images/hero/welding.webp",
    alt: "A welder guiding a torch along a heavy structural steel frame on the shop floor",
    label: "Heavy Fabrication",
    width: 1024,
    height: 1024,
    objectPosition: "48% 38%",
  },
  {
    src: "/images/hero/plant.webp",
    alt: "Bright export-ready Indian machinery and assembly bay with overhead cranes",
    label: "Assembly & Export",
    width: 1536,
    height: 864,
    objectPosition: "55% 48%",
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
    }, 3000);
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

