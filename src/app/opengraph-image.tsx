import { ImageResponse } from "next/og";

export const alt = "SourceInIndia — Engineered Components Sourced from India";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#0B1220",
          backgroundImage:
            "linear-gradient(to right, rgba(120,160,220,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(120,160,220,0.12) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#E6EDF5",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "2px solid rgba(79,195,247,0.35)",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(120,160,220,0.22)",
            paddingBottom: "22px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "28px",
                height: "28px",
                backgroundColor: "#111A2E",
                border: "1px solid rgba(79,195,247,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div style={{ width: "12px", height: "12px", backgroundColor: "#FF6B1A" }} />
            </div>
            <span style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
              SourceInIndia
            </span>
          </div>
          <span
            style={{
              fontSize: "16px",
              color: "#4FC3F7",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            SII-DWG-01 · DRAWING TO DOCK
          </span>
        </div>

        {/* Center headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <span
            style={{
              fontSize: "18px",
              color: "#FF6B1A",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
            }}
          >
            INDUSTRIAL SOURCING PARTNER
          </span>
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "#E6EDF5",
            }}
          >
            Engineered components from India. Sourced, inspected, shipped.
          </div>
          <div style={{ fontSize: "24px", color: "#9FB3C8", lineHeight: 1.4 }}>
            Castings · CNC Machining · Fabrications · Hydraulics · Wear Parts · Assemblies
          </div>
        </div>

        {/* Bottom rail */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(120,160,220,0.22)",
            paddingTop: "20px",
            fontSize: "16px",
            color: "#9FB3C8",
          }}
        >
          <span>CONFIDENTIAL DRAWING INTAKE · NDA AVAILABLE</span>
          <span style={{ color: "#4FC3F7" }}>sourceinindia.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}

