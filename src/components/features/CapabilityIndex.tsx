"use client";

import Image from "next/image";
import Link from "next/link";
import { ViewTransition, useRef, useState, type KeyboardEvent } from "react";
import { ManufacturingHero } from "./ManufacturingHero";
import { AddToRfqButton } from "./AddToRfqButton";
import type { CategoryItem, CategorySlug, IndustryItem } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

export type FamilyPreview = Pick<
  CategoryItem,
  "slug" | "title" | "summary" | "quotationInputs" | "applications"
> & { photo: string; caption: string };

export function CapabilityIndex({
  families,
  sectors,
}: {
  families: FamilyPreview[];
  sectors: Pick<IndustryItem, "slug" | "title">[];
}) {
  const [industry, setIndustry] = useState("");
  const [selected, setSelected] = useState<CategorySlug>(families[0].slug);
  const matches = families.filter(
    (item) => !industry || item.applications.some((slug) => slug === industry)
  );
  const family = matches.find((item) => item.slug === selected) ?? matches[0];
  const tablist = useRef<HTMLDivElement>(null);

  function moveTab(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const nextIndex = {
      ArrowDown: (index + 1) % matches.length,
      ArrowUp: (index + matches.length - 1) % matches.length,
      Home: 0,
      End: matches.length - 1,
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    setSelected(matches[nextIndex].slug);
    tablist.current?.querySelectorAll("button")[nextIndex]?.focus();
  }

  return (
    <>
      <ManufacturingHero
        onFamily={(slug) => {
          setIndustry("");
          setSelected(slug);
        }}
      />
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
              Browse the part families, see what each covers and find the details needed for a
              quotation.{" "}
              <Link href="/what-we-source" className="line-link">
                Full catalogue
              </Link>
            </p>
          </header>
          <div className="catalog-spread">
            <div className="family-file">
              <div className="application-filter">
                <label htmlFor="sector">Industry</label>
                <select
                  id="sector"
                  value={industry}
                  onChange={(event) => setIndustry(event.target.value)}
                >
                  <option value="">All industries</option>
                  {sectors.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <span className="micro" role="status">
                  {matches.length} {matches.length === 1 ? "family" : "families"}
                </span>
              </div>
              <div
                className="family-list"
                ref={tablist}
                role="tablist"
                aria-label="Product families"
                aria-orientation="vertical"
              >
                {matches.map((item, i) => (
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
                    {matches.map((item) => (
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
                  <p>{family.summary}</p>
                  <dl>
                    <dt>For quotation</dt>
                    <dd>{family.quotationInputs}</dd>
                  </dl>
                  <div className="specimen-links">
                    <Link className="line-link" href={`/submit-rfq?category=${family.slug}`}>
                      Request a quote for this family
                    </Link>
                    <Link className="line-link" href={`/what-we-source/${family.slug}`}>
                      Explore this family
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
