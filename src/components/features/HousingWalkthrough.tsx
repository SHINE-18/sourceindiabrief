"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

const stages = [
  {
    label: "Drawing",
    title: "Locate the bearing.",
    image: "/images/shop-floor/housing/drawing.webp",
    alt: "Line drawing of a bearing housing with a circular bore and two mounting feet",
    text: "The bore locates the bearing. Before quoting, the buyer and supplier agree on the bore fit, the mounting datum and the material grade.",
    record: "Dimensioned drawing and revision",
  },
  {
    label: "Casting",
    title: "Leave stock for the cut.",
    image: "/images/shop-floor/housing/casting.webp",
    alt: "Rough housing casting with an unfinished bore and mounting feet",
    text: "The foundry forms the housing around a core. The rough bore is deliberately undersize so the machinist has material to remove.",
    record: "Material grade and heat identification",
  },
  {
    label: "Machining",
    title: "Bring the bore to size.",
    image: "/images/categories/castings-forgings/specimen.webp",
    alt: "Finished bearing housing with a bright machined bore above its mounting feet",
    text: "The mounting faces establish the machining datum. The bore and its shoulder are then finished to the dimensions on the drawing.",
    record: "Machining drawing and datum references",
  },
  {
    label: "Inspection",
    title: "Measure the bearing seat.",
    image: "/images/shop-floor/housing/inspection.webp",
    alt: "An inspector measuring the housing bore with a dial bore gauge",
    text: "The inspector checks the bore at the specified positions and records the readings against the drawing limits.",
    record: "Dimensional inspection report",
  },
  {
    label: "Dispatch",
    title: "Protect the finished faces.",
    image: "/images/shop-floor/housing/dispatch.webp",
    alt: "Bearing housing secured in a timber base with its bore protected for shipment",
    text: "The packing team protects the machined surfaces, secures the feet and checks the part identification against the packing list.",
    record: "Packing list and release record",
  },
];

export function HousingWalkthrough() {
  const [active, setActive] = useState(0);
  const stage = stages[active];
  return (
    <section className="housing-route" id="housing-route" aria-labelledby="housing-title">
      <div className="site-width">
        <header className="housing-intro">
          <div>
            <p className="opening-label">Illustrative process study</p>
            <h2 id="housing-title">A bearing housing, from drawing to dispatch.</h2>
          </div>
          <p>
            Follow the same housing through five stages. Select a stage to see what changes and
            which record goes with it.
          </p>
        </header>
        <div className="housing-steps" role="group" aria-label="Manufacturing stage">
          {stages.map((item, i) => (
            <button
              key={item.label}
              type="button"
              aria-controls="housing-stage"
              aria-pressed={active === i}
              onClick={() => setActive(i)}
            >
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {item.label}
            </button>
          ))}
        </div>
        <div className="housing-scene" id="housing-stage">
          <figure data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}>
            <Image key={stage.image} src={stage.image} alt={stage.alt} width={1128} height={752} />
          </figure>
          <div className="housing-description" aria-live="polite" aria-atomic="true">
            <div>
              <p className="specimen-legend">
                Stage {active + 1} of {stages.length} · {stage.label}
              </p>
              <h3>{stage.title}</h3>
              <p>{stage.text}</p>
            </div>
            <dl>
              <dt>Reference document</dt>
              <dd>{stage.record}</dd>
            </dl>
          </div>
        </div>
        <Link className="housing-family" href="/what-we-source/castings-forgings">
          Explore Castings &amp; Forgings <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
