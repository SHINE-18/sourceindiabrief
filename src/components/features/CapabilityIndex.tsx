"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ViewTransition, useRef, useState, type KeyboardEvent } from "react";
import { AddToRfqButton } from "./AddToRfqButton";
import type { CategoryItem, CategorySlug } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

export type FamilyPreview = Pick<
  CategoryItem,
  "slug" | "title" | "summary" | "quotationInputs" | "applications"
> & { photo: string; caption: string };

export function CapabilityIndex({
  families,
}: {
  families: FamilyPreview[];
}) {
  const [selected, setSelected] = useState<CategorySlug>(families[0].slug);
  const family = families.find((item) => item.slug === selected) ?? families[0];
  const tablist = useRef<HTMLDivElement>(null);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = {
      ArrowDown: (index + 1) % families.length,
      ArrowUp: (index + families.length - 1) % families.length,
      Home: 0,
      End: families.length - 1,
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    setSelected(families[nextIndex].slug);
    tablist.current?.querySelectorAll("button")[nextIndex]?.focus();
  }

  return (
    <>
      <section
        className="catalog catalog-ready section-pad"
        id="source"
        aria-labelledby="source-title"
      >
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">What we source</p>
              <h2 id="source-title">Component index.</h2>
            </div>
            <p>
              <Link href="/what-we-source" className="line-link catalogue-link">
                <span className="menu-reel">
                  <span>Full catalogue</span>
                  <span aria-hidden="true">Full catalogue</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </p>
          </header>
          <div className="catalog-spread">
            <div className="family-file">
              <div
                className="family-list"
                ref={tablist}
                role="tablist"
                aria-label="Product families"
                aria-orientation="vertical"
              >
                {families.map((item, i) => (
                  <button
                    key={item.slug}
                    type="button"
                    role="tab"
                    aria-selected={item.slug === family?.slug}
                    aria-controls="family-sheet"
                    tabIndex={item.slug === family?.slug ? 0 : -1}
                    onKeyDown={(event) => moveTab(event, i)}
                    onClick={() => setSelected(item.slug)}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
              {family && (
                <label className="family-native">
                  Product family
                  <select
                    value={family.slug}
                    onChange={(event) => setSelected(event.target.value as CategorySlug)}
                  >
                    {families.map((item) => (
                      <option value={item.slug} key={item.slug}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            {family && (
              <article
                className="specimen"
                id="family-sheet"
                role="tabpanel"
                aria-labelledby="family-title"
                tabIndex={0}
                key={family.slug}
              >
                <ViewTransition
                  name={`specimen-${family.slug}`}
                  share="specimen-transfer"
                  default="none"
                >
                  <figure
                    className="specimen-photo"
                    data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
                  >
                    <Link
                      href={`/what-we-source/${family.slug}`}
                      aria-label={`Inspect ${family.title}`}
                    >
                      <Image src={family.photo} alt={family.caption} width={720} height={480} />
                    </Link>
                    <figcaption>{family.caption}</figcaption>
                  </figure>
                </ViewTransition>
                <div className="specimen-copy">
                  <h3 id="family-title">{family.title}</h3>
                  <details className="specimen-quotation">
                    <summary>For quotation</summary>
                    <p>{family.quotationInputs}</p>
                  </details>
                  <div className="specimen-links">
                    <Link className="line-link catalogue-link" href={`/submit-rfq?category=${family.slug}`}>
                      <span className="menu-reel"><span>Request a quote</span><span aria-hidden="true">Request a quote</span></span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                    </Link>
                    <Link className="line-link catalogue-link" href={`/what-we-source/${family.slug}`}>
                      <span className="menu-reel"><span>Explore this family</span><span aria-hidden="true">Explore this family</span></span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                    </Link>
                    <AddToRfqButton
                      id={`cat-${family.slug}`}
                      type="category"
                      label={family.title}
                      categorySlug={family.slug}
                      variant="paper"
                    />
                  </div>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
