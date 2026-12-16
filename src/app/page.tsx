import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BrickWall, Construction, Factory, Layers, Pickaxe, Recycle, Route, type LucideIcon } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CapabilityIndex } from "@/components/features/CapabilityIndex";
import { HeroSlideshow } from "@/components/features/HeroSlideshow";
import { HeroMessages } from "@/components/features/HeroMessages";
import { IndustryImage } from "@/components/features/IndustryImage";
import { ScrollRevealObserver } from "@/components/features/ScrollRevealObserver";

import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { CapabilitiesList } from "@/components/features/CapabilitiesList";
import { sourcingNotes } from "@/content/sourcing-notes";
import { shopFloorOperations } from "@/content/shop-floor";
import { getAllInsights } from "@/lib/insights";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";
import "@/styles/home.css";

const applicationIcons: Record<string, LucideIcon> = {
  mining: Pickaxe,
  construction: Construction,
  asphalt: Route,
  concrete: BrickWall,
  "industrial-processing": Factory,
  recycling: Recycle,
};

const industryCards = [
  { title: "Industrial equipment", summary: "Crusher frames, gearbox housings, drive shafts and wear liners.", photo: "Industrial-equipment-v2" },
  { title: "Energy and infrastructure", summary: "Pump housings, pipe flanges, valve assemblies and skid bases.", photo: "Energy-and-infrastructure-v2" },
  { title: "Automotive and mobility", summary: "Wheel hubs, bearing caps, drive gears and mounting brackets.", photo: "Automotive-and-mobility-v2" },
  { title: "Construction and built environment", summary: "Structural steel frames, access platforms, lifting cylinders and pivot pins.", photo: "Construction-and-built-environment-v2" },
  { title: "Specialist requirements", summary: "Machined flanges, hydraulic manifold blocks and custom shaft couplings.", photo: "Specialist-requirements-v2" },
];

const steps = [
  ["Discover", "Understand your technical, commercial and operational requirements."],
  ["Engineer", "Clarify specifications, materials, tolerances and manufacturability."],
  ["Qualify", "Identify, assess and select the right manufacturing partners."],
  ["Produce", "Coordinate production, quality control and delivery."],
  ["Improve", "Build knowledge and continuously strengthen the supply relationship."],
];

export default function HomePage() {
  const posts = getAllInsights().slice(0, 3);
  const notes = posts.length
    ? posts.map((p) => ({ ...p, href: `/insights/${p.slug}`, link: "Read article" }))
    : sourcingNotes;
  return (
    <main id="main-content" className="workshop">
      <ScrollRevealObserver />
      <section id="top" aria-labelledby="hero-heading">
        <div className="welder-opening">
          <HeroSlideshow />
          <div className="welder-brand"><Logo /></div>
          <HeroMessages>
            <Link className="button button-brass" href="/submit-rfq">Request a quote <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </HeroMessages>
        </div>
      </section>
      <div className="capability-curtain">
        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="wrap service-spread capability-overview">
            <header>
              <div>
                <p className="eyebrow">Capabilities</p>
                <h2 id="services-title">Capabilities</h2>
              </div>
              <p>From engineering intent to dependable industrial supply.</p>
            </header>
            <CapabilitiesList />
          </div>
        </section>
        <CapabilityIndex
          families={categories.map(
            ({ slug, title, summary, quotationInputs, applications, images }) => ({
              slug,
              title,
              summary,
              quotationInputs,
              applications,
              photo: `/images/categories/${slug}/preview.webp`,
              caption: images.hero.shotBrief,
            })
          )}
        />
      </div>

      <section
        className="applications section-pad"
        id="industries"
        aria-labelledby="industries-title"
      >
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">Industries</p>
              <h2 id="industries-title">Industrial capability for demanding sectors.</h2>
            </div>
            <p>
              Explore typical parts by industry, or browse the catalogue by component family.
              <Link className="line-link catalogue-link" href="/what-we-source">
                Browse components <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </p>
          </header>
          <div className="sector-cards">
            {industryCards.map(({ title, summary, photo }) => (
              <article className="sector-card" key={photo}>
                <IndustryImage src={`/images/industry-cards/${photo}.webp`} />
                <div className="sector-card-copy">
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="industry-applications section-pad" aria-labelledby="applications-title">
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">Applications</p>
              <h2 id="applications-title">Industries we supply.</h2>
            </div>
            <p>
              <Link className="line-link catalogue-link" href="/industries">
                <span className="menu-reel">
                  <span>Explore industries</span>
                  <span aria-hidden="true">Explore industries</span>
                </span>
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </p>
          </header>
          <div className="application-links">
            {industries.map((industry) => {
              const Icon = applicationIcons[industry.slug] ?? Layers;
              return (
              <article key={industry.slug}>
                <h3 className="application-link-heading"><Icon aria-hidden="true" size={24} strokeWidth={1.6} />{industry.title}</h3>
                <span className="application-link-summary">{industry.summary}</span>
              </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="route section-pad" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">Our process</p>
              <h2 id="process-title">A disciplined path from requirement to reliable supply.</h2>
            </div>
          </header>
          <ol className="route-steps">
            {steps.map(([title, copy], i) => (
              <li key={title}>
                <span className="step-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
          <Link className="section-link line-link catalogue-link" href="/how-we-work">
            <span className="menu-reel">
              <span>Explore our approach</span>
              <span aria-hidden="true">Explore our approach</span>
            </span>
            <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
      <section className="shop-floor section-pad" id="manufacturing" aria-labelledby="shop-title">
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">Manufacturing</p>
              <h2 id="shop-title">On the shop floor.</h2>
            </div>
            <p>
              Explore the processes behind a finished component.{" "}
              <Link className="line-link catalogue-link" href="/shop-floor">
                <span className="menu-reel"><span>See process checks</span><span aria-hidden="true">See process checks</span></span>
                    <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </p>
          </header>
          <div className="operation-gallery">
            {shopFloorOperations.map((op, i) => (
              <details className="operation" name="operations" open={i === 0} key={op.code}>
                <summary data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}>
                  <Image src={op.imageSrc} alt={op.imageAlt} width={1024} height={768} />
                  <span className="operation-title">{op.process}</span>
                  <span className="operation-toggle" aria-hidden="true" />
                </summary>
                <div className="operation-note">
                  <p>{op.routeChecks[0]}</p>
                  <Link href={`/what-we-source/${op.categorySlug}`}>
                    Explore {op.process.toLowerCase()}
                  </Link>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="insights section-pad" id="insights" aria-labelledby="notes-title">
        <div className="wrap notes-spread">
          <header>
            <p className="eyebrow">Insights</p>
            <h2 id="notes-title">Sourcing notes.</h2>
            <Link className="section-link line-link catalogue-link" href="/insights">
              <span className="menu-reel"><span>Insights library</span><span aria-hidden="true">Insights library</span></span>
                    <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </header>
          <div className="notes">
            {notes.map((note, i) => (
              <details key={note.href} name="guides" open={i === 0}>
                <summary>{note.title}</summary>
                <p>{note.excerpt}</p>
                <Link className="line-link catalogue-link" href={note.href}>
                  <span className="menu-reel"><span>{note.link}</span><span aria-hidden="true">{note.link}</span></span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                </Link>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="india" id="why-india" aria-labelledby="india-title">
        <figure
          className="india-image"
          data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
        >
          <Image
            src="/images/operations/plant.webp"
            alt="Manufacturing hall with machine tools and overhead cranes"
            width={1536}
            height={864}
          />
        </figure>
        <div className="india-copy">
          <p className="eyebrow">About us</p>
          <h2 id="india-title">
            A Trusted Partner for
            <br />
            Global Manufacturing
          </h2>
          <p>
            From engineered components to complete assemblies, we help international companies build reliable, competitive and scalable supply chains in India.
          </p>
          <Link className="line-link catalogue-link" href="/about">
            <span className="menu-reel"><span>About Source In India</span><span aria-hidden="true">About Source In India</span></span>
                    <ArrowUpRight aria-hidden="true" size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
