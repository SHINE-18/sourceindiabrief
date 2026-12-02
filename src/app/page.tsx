import Image from "next/image";
import Link from "next/link";
import "@/styles/home.css";
import {
  ArrowRight,
  CheckCircle2,
  Cog,
  FileCheck2,
  Flame,
  HardHat,
  Layers,
  Lock,
  Pickaxe,
  Recycle,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { ManufacturingHero } from "@/components/features/ManufacturingHero";
import { CapabilityIndex } from "@/components/features/CapabilityIndex";
import { SmartImage } from "@/components/blueprint/SmartImage";
import { categories } from "@/content/categories";
import { DynamicMachineExplorer } from "@/components/features/DynamicFeatures";
import { ButtonLink } from "@/components/ui/Button";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { siteConfig } from "@/content/site-config";
import type { CategorySlug, IndustrySlug } from "@/content/types";
import { IMAGE_PROTECTION_ENABLED, IMAGE_WATERMARK_TEXT } from "@/lib/image-protection";
import { getAllInsights } from "@/lib/insights";

const safeguardIcons = [FileCheck2, ShieldCheck, ScanLine, Lock];

const industryIcons: Record<IndustrySlug, typeof Pickaxe> = {
  mining: Pickaxe,
  construction: HardHat,
  asphalt: Flame,
  concrete: Layers,
  "industrial-processing": Cog,
  recycling: Recycle,
};

const howItWorksSummary = [
  {
    code: "STEP 01",
    title: "Submit drawing",
    detail:
      "Share CAD, PDF drawings, material grade, annual volume, and destination requirements under strict confidentiality.",
  },
  {
    code: "STEP 02",
    title: "Feasibility & supplier match",
    detail:
      "We verify process route, foundry or CNC capacity, and shortlist qualified Indian plants aligned to your tolerances.",
  },
  {
    code: "STEP 03",
    title: "Quote, samples, production",
    detail:
      "Line-item quotation with tooling clarity, followed by first-article samples and documented production batch runs.",
  },
  {
    code: "STEP 04",
    title: "Inspection & shipping",
    detail:
      "Dimensional, NDT, and material certs verified pre-shipment before seaworthy crating and export documentation.",
  },
];

// DRAFT_COPY — verified non-numeric points
const whyIndiaHighlights = [
  {
    code: "IND-CAP",
    title: "Depth across foundry & machining clusters",
    description:
      "Specialised regional ecosystems for ferrous castings, closed-die forgings, heavy plate fabrication, and multi-axis CNC finishing.",
  },
  {
    code: "IND-ENG",
    title: "Build-to-print engineering capability",
    description:
      "Export-oriented plants familiar with ASTM, EN, DIN, and ISO drawing conventions, metallurgical testing, and CMM inspection.",
  },
  {
    code: "IND-RISK",
    title: "Managed risk on the ground",
    description:
      "Direct plant audits, clear escalation lines, milestone witness checks, and IP-controlled drawing distribution solve remote sourcing gaps.",
  },
];

interface ShopFloorOperation {
  code: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  categorySlug: CategorySlug;
  routeChecks: string[];
}

const shopFloorOperations: ShopFloorOperation[] = [
  {
    code: "OPS-01 · CASTING & FORGING",
    title: "Foundry & Pour Control",
    subtitle: "Green sand · Resin no-bake · Shell mould · Closed-die forging",
    imageSrc: "/images/operations/foundry.webp",
    imageAlt:
      "Rough iron and alloy steel industrial castings staged on an audited Indian foundry yard",
    summary:
      "Metallurgy controlled per melt ladle across grey iron, SG ductile iron, high-chrome iron, and manganese or alloy steel.",
    categorySlug: "castings-forgings",
    routeChecks: [
      "Pattern & gating allowance sign-off before first pour",
      "Spectrometer (OES) heat-batch chemistry & EN 10204 3.1 certs",
      "Normalising, quench/temper verify + UT / MPI non-destructive checks",
    ],
  },
  {
    code: "OPS-02 · PRECISION MACHINING",
    title: "CNC Turning, Milling & Bores",
    subtitle: "Multi-axis centres · Deep-hole drilling · Cylindrical grinding",
    imageSrc: "/images/operations/machining.webp",
    imageAlt: "Precision bore and outer-diameter gauging on a machined industrial steel shaft",
    summary:
      "Tight-tolerance bar stock, forged blanks, and proof-machined castings inspected against your GD&T datums before shipment.",
    categorySlug: "precision-machining",
    routeChecks: [
      "First-Article Inspection (FAI) across critical GD&T callouts",
      "CMM concentricity, true-position, and Ra surface finish readings",
      "Go/no-go spline, thread & bearing-journal verification",
    ],
  },
  {
    code: "OPS-03 · FABRICATION & SKIDS",
    title: "Heavy Weldments & Frames",
    subtitle: "CNC plate profiling · Qualified welds · Post-weld line boring",
    imageSrc: "/images/operations/welding.webp",
    imageAlt: "Heavy welded structural steel machine frame staged inside an Indian fabrication bay",
    summary:
      "Structural frames, conveyor trusses, chutes, and modular skids built to WPS procedures with stress relief and export coating.",
    categorySlug: "engineered-fabrications",
    routeChecks: [
      "Qualified WPS / welder records and weld NDT (DPT / MPI / UT)",
      "Vibratory or furnace stress relief prior to datum line-boring",
      "Sa 2.5 abrasive blast prep and wet-film / DFT paint audit",
    ],
  },
];

export default function HomePage() {
  const { trust, fallbackProcessClaims } = siteConfig;
  const trustStats = [
    trust.yearsExperience ? { label: "Years Experience", value: trust.yearsExperience } : null,
    trust.qualifiedSuppliers
      ? { label: "Qualified Plants", value: trust.qualifiedSuppliers }
      : null,
    trust.countriesServed ? { label: "Export Markets", value: trust.countriesServed } : null,
    ...trust.certifications.map((cert) => ({ label: "Compliance", value: cert })),
  ].filter(Boolean) as Array<{ label: string; value: string }>;

  const publishedInsights = getAllInsights(false).slice(0, 3);

  return (
    <main id="main-content" className="home">
      <ManufacturingHero />
      <section className="safeguards" aria-label="Core sourcing safeguards">
        <ul className="site-width">
          {trustStats.length
            ? trustStats.map((stat) => (
                <li key={stat.label + stat.value}>
                  <b>{stat.value}</b> {stat.label}
                </li>
              ))
            : fallbackProcessClaims.map((claim, index) => {
                const Icon = safeguardIcons[index] ?? ShieldCheck;
                return (
                  <li key={claim}>
                    <Icon size={21} aria-hidden="true" />
                    {claim}
                  </li>
                );
              })}
        </ul>
      </section>

      <section id="components" className="capability-scene surface-paper">
        <div className="site-width scene">
          <div className="scene-heading">
            <div>
              <h2>
                What we <em className="editorial-word">source.</em>
              </h2>
              <p>Eight component families, built to your drawings and specifications.</p>
            </div>
            <ButtonLink href="/what-we-source" variant="secondary" surface="paper">
              View full catalogue
            </ButtonLink>
          </div>
          <CapabilityIndex
            families={categories.map(({ slug, code, title, summary, quotationInputs, images }) => ({
              slug,
              code,
              title,
              summary,
              quotationInputs,
              image: (
                <SmartImage
                  {...images.hero}
                  categorySlug={slug}
                  showCornerMarks={false}
                  sizes="(max-width: 820px) 90vw, 49vw"
                />
              ),
            }))}
          />
        </div>
      </section>

      <section id="operations" className="operations-scene surface-paper">
        <div className="site-width scene">
          <div className="scene-heading">
            <div>
              <h2>
                On the shop floor
              </h2>
              <p>
                Direct shop-floor control across Indian foundries, multi-axis CNC bays, and heavy
                fabrication yards.
              </p>
            </div>
            <ButtonLink href="/services/inspection-quality" variant="ghost" surface="paper">
              Inspect QA protocol
            </ButtonLink>
          </div>

          <div className="inspection-strip">
            <div
              className="inspection-photo"
              data-protected-image={IMAGE_PROTECTION_ENABLED ? "true" : undefined}
            >
              <Image
                src="/images/helical-gearset.jpg"
                alt="Close inspection of ground helical gearset teeth in alloy steel"
                fill
                sizes="(max-width: 1050px) 100vw, 58vw"
              />
              {IMAGE_PROTECTION_ENABLED ? (
                <span className="image-watermark-layer" aria-hidden="true">
                  <span className="image-watermark-badge">{IMAGE_WATERMARK_TEXT}</span>
                </span>
              ) : null}
            </div>
            <div className="inspection-meta">
              <small>CLOSE INSPECTION · SII-PT-01</small>
              <h3>Ground helical flanks, checked tooth by tooth</h3>
              <p>
                Every sub-assembly breaks down into verifiable tolerances—case depth, HRC hardness,
                profile lead error, and blue-contact tooth bearing verified before crating.
              </p>
              <div className="inspection-actions">
                <ButtonLink href="/submit-rfq?category=power-transmission" size="sm">
                  Quote power transmission
                </ButtonLink>
                <ButtonLink href="/what-we-source/power-transmission" variant="ghost" surface="paper" size="sm">
                  See gear &amp; shaft specs
                </ButtonLink>
              </div>
            </div>
          </div>

          <div className="operations-grid">
            {shopFloorOperations.map((op) => (
              <article key={op.code} className="operation-card surface-paper">
                <div
                  className="operation-photo"
                  data-protected-image={IMAGE_PROTECTION_ENABLED ? "true" : undefined}
                >
                  <Image
                    src={op.imageSrc}
                    alt={op.imageAlt}
                    fill
                    sizes="(max-width: 740px) 100vw, (max-width: 1050px) 50vw, 33vw"
                  />
                  {IMAGE_PROTECTION_ENABLED ? (
                    <span className="image-watermark-layer" aria-hidden="true">
                      <span className="image-watermark-badge">{IMAGE_WATERMARK_TEXT}</span>
                    </span>
                  ) : null}
                </div>
                <div className="operation-body">
                  <small>{op.code}</small>
                  <h3>{op.title}</h3>
                  <p>{op.summary}</p>
                  <details className="operation-details">
                    <summary>Process &amp; inspection controls</summary>
                    <ul>
                      {op.routeChecks.map((check) => (
                        <li key={check}>• {check}</li>
                      ))}
                    </ul>
                  </details>
                  <div className="operation-links">
                    <Link href={`/what-we-source/${op.categorySlug}`}>View component specs</Link>
                    <Link href={`/submit-rfq?category=${op.categorySlug}`}>Quote family →</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="paper-scene surface-paper">
        <div className="site-width scene">
          <div className="scene-heading">
            <div>
              <h2>
                Sourcing services
              </h2>
              <p>What our team executes on the ground between RFQ receipt and arrival at dock.</p>
            </div>
            <ButtonLink href="/services" variant="secondary" surface="paper">
              All service scopes
            </ButtonLink>
          </div>

          <div className="services-track-grid">
            {services.map((svc) => (
              <article key={svc.slug} className="service-track">
                <div>
                  <h3>{svc.title}</h3>
                  <p>{svc.summary}</p>
                </div>
                <details>
                  <summary>Included work</summary>
                  <ul className="service-work-list">
                    {svc.included.slice(0, 3).map((item) => (
                      <li key={item}>
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </details>
                <div className="service-track-footer">
                  <Link href={`/services/${svc.slug}`}>
                    <span>See {svc.title.toLowerCase()} scope</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="compact-workflow">
            <div className="scene-heading" style={{ marginBottom: "1.25rem" }}>
              <div>
                <h3 className="milestone-title">
                  Four milestones from drawing to dock
                </h3>
              </div>
              <ButtonLink href="/how-we-work" variant="secondary" surface="paper" size="sm">
                Full 9-step process
              </ButtonLink>
            </div>
            <ol className="workflow-list">
              {howItWorksSummary.map((step) => (
                <li key={step.code}>
                  <small>{step.code}</small>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="site-width scene">
        <DynamicMachineExplorer />
      </section>

      <section className="paper-scene surface-paper">
        <div className="site-width scene">
          <div className="scene-heading">
            <h2>
              Industries we supply<span>.</span>
            </h2>
            <ButtonLink href="/industries" variant="secondary" surface="paper">
              Explore all industries
            </ButtonLink>
          </div>
          <div className="sector-grid">
            {industries.map((industry) => {
              const Icon = industryIcons[industry.slug];
              return (
                <Link key={industry.slug} href={`/industries/${industry.slug}`}>
                  <Icon aria-hidden="true" size={25} strokeWidth={1.5} />
                  <div>
                    <h3>{industry.title}</h3>
                    <p>{industry.summary}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="regional-scene surface-paper">
        <div className="site-width scene">
          <div className="scene-heading">
            <h2>
              Why India<span>?</span>
            </h2>
            <ButtonLink href="/why-india" variant="ghost" surface="paper">
              Explore manufacturing clusters
            </ButtonLink>
          </div>
          <div className="why-india-layout">
            <figure className="plant-showcase">
              <div
                className="plant-photo"
                data-protected-image={IMAGE_PROTECTION_ENABLED ? "true" : undefined}
              >
                <Image
                  src="/images/operations/plant.webp"
                  alt="Overhead crane bay inside an export-oriented Indian machinery manufacturing plant"
                  fill
                  sizes="(max-width: 1050px) 100vw, 44vw"
                />
                {IMAGE_PROTECTION_ENABLED ? (
                  <span className="image-watermark-layer" aria-hidden="true">
                    <span className="image-watermark-badge">{IMAGE_WATERMARK_TEXT}</span>
                  </span>
                ) : null}
              </div>
              <figcaption className="plant-caption">
                <strong>EXPORT CLUSTER PLANT</strong>
                <span>Machining, assembly &amp; container load-out</span>
              </figcaption>
            </figure>
            <div className="regional-grid">
              {whyIndiaHighlights.map((item) => (
                <article key={item.code}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {publishedInsights.length > 0 && (
        <section className="paper-scene surface-paper">
          <div className="site-width scene">
            <p className="eyebrow">
              <span className="datum" />
              Engineering &amp; procurement
            </p>
            <div className="scene-heading">
              <h2>
                Latest insights<span>.</span>
              </h2>
              <ButtonLink href="/insights" variant="secondary" surface="paper">
                All articles
              </ButtonLink>
            </div>
            <div className="regional-grid">
              {publishedInsights.map((post) => (
                <article key={post.slug}>
                  <small>
                    {post.category} · {post.readingTimeMinutes} min read
                  </small>
                  <h3>
                    <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="rfq-band surface-paper">
        <div className="site-width scene">
          <div>
            <p className="eyebrow">
              <Lock size={15} aria-hidden="true" />
              Confidential drawing intake
            </p>
            <h2>Have a <em className="editorial-word">drawing?</em></h2>
            <p>
              Upload CAD or PDF drawings for an isolated engineering review and itemized quotation
              pack—or request a mutual NDA before sharing any proprietary files.
            </p>
          </div>
          <div className="rfq-band-actions">
            <ButtonLink href="/submit-rfq" size="lg">
              Submit an RFQ <ArrowRight size={18} aria-hidden="true" />
            </ButtonLink>
            <Link href="/confidentiality">How we handle drawings &amp; NDA</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
