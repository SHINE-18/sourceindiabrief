import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HousingWalkthrough } from "@/components/features/HousingWalkthrough";
import { PageOpening } from "@/components/layout/PageOpening";
import { shopFloorOperations } from "@/content/shop-floor";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

export const metadata: Metadata = {
  title: "Shop Floor",
  description:
    "Explore casting, machining and fabrication with the process and inspection checks used to quote drawing-controlled components.",
  alternates: { canonical: "/shop-floor" },
};

export default function ShopFloorPage() {
  return (
    <main id="main-content">
      <PageOpening
        label="Manufacturing"
        title="On the shop floor."
        summary="Follow a component through casting, machining and fabrication. Each process brings a different set of drawing requirements and inspection checks."
        image="/images/operations/plant.webp"
        imageAlt="Machine shop with overhead cranes"
      />
      <HousingWalkthrough />
      <div className="site-width process-files">
        {shopFloorOperations.map((op) => (
          <article className="process-file" key={op.code}>
            <figure data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}>
              <Image src={op.imageSrc} alt={op.imageAlt} width={1024} height={768} />
              <figcaption>{op.process}</figcaption>
            </figure>
            <div>
              <p className="opening-label">{op.subtitle}</p>
              <h2>{op.title}</h2>
              <p>{op.summary}</p>
              <ul>
                {op.routeChecks.map((check) => (
                  <li key={check}>{check}</li>
                ))}
              </ul>
              <Link href={`/what-we-source/${op.categorySlug}`}>Explore this component family</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
