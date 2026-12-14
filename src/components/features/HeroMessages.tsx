"use client";

import { useEffect, useState, type ReactNode } from "react";

const messages = [
  ["India’s Strength.", "Your Advantage.", "We connect the world’s industrial ambitions with India’s manufacturing strength."],
  ["Why Source", "in India?", "We match your drawings, materials and tolerances with qualified manufacturers in India."],
  ["From Drawing", "to Delivery.", "We coordinate samples, production and inspection through to shipment."],
] as const;

export function HeroMessages({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setPlaying(!preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setActive((index) => (index + 1) % messages.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [playing]);

  return (
    <div className="welder-copy">
      <h1 id="hero-heading" className="hero-message-stack">
        {messages.map(([first, second], index) => (
          <span key={first} aria-hidden={index !== active}>{first}<br />{second}</span>
        ))}
      </h1>
      <p className="hero-message-stack">
        {messages.map(([first, , description], index) => (
          <span key={first} aria-hidden={index !== active}>{description}</span>
        ))}
      </p>
      <div className="hero-message-actions">
        {children}
        <button type="button" onClick={() => setPlaying(!playing)}>
          {playing ? "Pause text" : "Play text"}
        </button>
      </div>
    </div>
  );
}
