import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/ui/BrandMark";

export const alt = "SourceInIndia. Built to print. Sourced in India.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const gearset = await readFile(join(process.cwd(), "public/images/open-drive-assembly.jpg"));
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#0f2b46",
        color: "#f5f4ee",
        fontFamily: "sans-serif",
      }}
    >
      {/* Next's ImageResponse embeds the local image in the generated PNG. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        alt=""
        src={`data:image/jpeg;base64,${gearset.toString("base64")}`}
        width={1200}
        height={630}
        style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: 0,
          left: 0,
          ...size,
          backgroundImage:
            "linear-gradient(90deg, #0f2b46 12%, rgba(15,43,70,0.9) 38%, rgba(15,43,70,0) 85%)",
        }}
      />
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "44px 54px",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 28, fontWeight: 700 }}
        >
          <BrandMark />
          SourceInIndia
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontWeight: 700 }}>
          <span style={{ color: "#c8a052", fontSize: 18, letterSpacing: 3, marginBottom: 18 }}>
            INDUSTRIAL SOURCING PARTNER
          </span>
          <span style={{ fontSize: 78, letterSpacing: -4, lineHeight: 1 }}>Engineered parts.</span>
          <span style={{ fontSize: 78, letterSpacing: -4, lineHeight: 1, color: "#c8a052" }}>
            Sourced in India.
          </span>
        </div>
        <span style={{ color: "#e2e5dc", fontSize: 22 }}>sourceinindia.com</span>
      </div>
    </div>,
    size
  );
}
