import { Boxes, DraftingCompass, Factory, Layers, ShieldCheck, Ship } from "lucide-react";
import styles from "./CapabilitiesList.module.css";

export const capabilities = [
  { title: "Engineering", summary: "Translate requirements into practical, manufacturable solutions.", icon: DraftingCompass },
  { title: "Sourcing", summary: "Identify and qualify the right Indian manufacturing partners.", icon: Layers },
  { title: "Manufacturing", summary: "Coordinate production with consistency, transparency and control.", icon: Factory },
  { title: "Procurement", summary: "Manage cost, quality, timelines and communication with discipline.", icon: Boxes },
  { title: "Quality assurance", summary: "Build confidence through structured inspection and accountability.", icon: ShieldCheck },
  { title: "Shipment", summary: "Consolidated export dispatch.", icon: Ship },
];

export function CapabilitiesList() {
  return (
    <ul className={`capabilities-list ${styles.list}`} aria-label="Capabilities">
      {capabilities.map(({ title, summary, icon: Icon }) => (
        <li key={title} id={`capability-${title.toLowerCase().replaceAll(" ", "-")}`}>
          <Icon aria-hidden="true" size={34} strokeWidth={1.5} />
          <strong>{title}</strong>
          <p>{summary}</p>
        </li>
      ))}
    </ul>
  );
}
