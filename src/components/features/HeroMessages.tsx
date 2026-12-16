import type { ReactNode } from "react";

export function HeroMessages({ children }: { children: ReactNode }) {
  return (
    <div className="welder-copy">
      <h1 id="hero-heading">
        India’s Strength.
        <br />
        Your Advantage.
      </h1>
      <p>We connect the world’s industrial ambitions with India’s manufacturing strength.</p>
      <div className="hero-message-actions">{children}</div>
    </div>
  );
}
