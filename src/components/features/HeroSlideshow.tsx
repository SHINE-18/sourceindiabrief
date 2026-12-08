"use client";

import { useEffect, useRef } from "react";

export function HeroSlideshow() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => {
      const video = videoRef.current;
      if (!video) return;
      if (preference.matches) {
        video.pause();
      } else {
        void video.play().catch(() => {
          // The video stays paused if autoplay is unavailable.
        });
      }
    };
    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => preference.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <div className="welder-photo" aria-hidden="true">
      <video
        ref={videoRef}
        className="hero-video"
        src="/images/hero/sourcebrief.mp4"
        poster="/images/hero/sourcebrief-poster.webp"
        muted
        loop
        playsInline
        preload="metadata"
      />
    </div>
  );
}
