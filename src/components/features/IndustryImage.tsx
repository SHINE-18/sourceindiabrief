"use client";

import Image from "next/image";
import type { PointerEvent } from "react";

export function IndustryImage({ src }: { src: string }) {
  function moveReveal(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--reveal-x", `${event.clientX - bounds.left}px`);
    event.currentTarget.style.setProperty("--reveal-y", `${event.clientY - bounds.top}px`);
  }

  return (
    <div className="sector-image" onPointerMove={moveReveal}>
      <Image src={src} alt="" width={560} height={200} />
    </div>
  );
}
