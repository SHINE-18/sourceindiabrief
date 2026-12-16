"use client";

import { useEffect } from "react";

/**
 * Progressively enhances below-the-fold sections inside `.workshop` with a single,
 * restrained upward reveal as the visitor scrolls. Never hides content on SSR,
 * without JavaScript, or when `prefers-reduced-motion: reduce` is enabled.
 */
export function ScrollRevealObserver() {
  useEffect(() => {
    const panel = document.querySelector<HTMLElement>(".capability-curtain > .services");
    if (!panel || !("ResizeObserver" in window)) return;

    // Let tall panels scroll through their final row before they stick.
    const resize = new ResizeObserver(() => {
      panel.style.setProperty("--panel-height", panel.offsetHeight + "px");
    });
    resize.observe(panel, { box: "border-box" });
    return () => resize.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".workshop > section:not(#top) .section-head, .capability-curtain .section-head, .workshop .service-spread > header, .workshop .capabilities-list li, .workshop .sector-card, .workshop .notes-spread, .workshop .operation-gallery, .workshop .route-steps li, .workshop > section.india .india-copy"
      )
    );

    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-reveal", "visible");
            if (!entry.target.matches(".route-steps li")) observer.unobserve(entry.target);
          } else if (entry.target.matches(".route-steps li")) {
            entry.target.setAttribute("data-reveal", "pending");
          }
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    const foldY = window.innerHeight * 0.92;
    for (const el of targets) {
      const rect = el.getBoundingClientRect();
      if (rect.top > foldY) {
        el.setAttribute("data-reveal", "pending");
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      targets.forEach((target) => target.removeAttribute("data-reveal"));
    };
  }, []);

  return null;
}
