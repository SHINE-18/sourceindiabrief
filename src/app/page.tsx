import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2, CarFront, Layers, Settings, UtilityPole } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CapabilityIndex } from "@/components/features/CapabilityIndex";
import { HeroSlideshow } from "@/components/features/HeroSlideshow";
import { ScrollRevealObserver } from "@/components/features/ScrollRevealObserver";

import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { CapabilitiesList } from "@/components/features/CapabilitiesList";
import { sourcingNotes } from "@/content/sourcing-notes";
import { shopFloorOperations } from "@/content/shop-floor";
import { getAllInsights } from "@/lib/insights";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";
import "@/styles/home.css";

const industryCards = [
  { title: "Industrial equipment", summary: "Engineered components and assemblies for demanding applications.", photo: "Industrial-equipment-v2", icon: Settings },
  { title: "Energy and infrastructure", summary: "Reliable manufacturing support for critical systems and projects.", photo: "Energy-and-infrastructure-v2", icon: UtilityPole },
  { title: "Automotive and mobility", summary: "Precision, repeatability and supply-chain discipline.", photo: "Automotive-and-mobility-v2", icon: CarFront },
  { title: "Construction and built environment", summary: "Manufacturing capability for durable, high-performance products.", photo: "Construction-and-built-environment-v2", icon: Building2 },
  { title: "Specialist requirements", summary: "A flexible approach for complex or highly specific sourcing needs.", photo: "Specialist-requirements-v2", icon: Layers },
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
          <div className="welder-copy">
            <h1 id="hero-heading">India’s Strength.<br />Your Advantage.</h1>
            <p>We connect the world’s industrial ambitions with India’s manufacturing strength.</p>
            <Link className="button button-brass" href="/submit-rfq">Request a quote <ArrowUpRight size={19} aria-hidden="true" /></Link>
          </div>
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
        sectors={industries.map(({ slug, title }) => ({ slug, title }))}
      />

      <section className="services section-pad" id="services" aria-labelledby="services-title">
        <div className="wrap service-spread capability-overview">
          <header>
            <div>
              <p className="eyebrow">Services</p>
              <h2 id="services-title">Capabilities</h2>
            </div>
            <p>From engineering intent to dependable industrial supply.</p>
            <Link className="section-link line-link" href="/services">
              Explore our capabilities
            </Link>
          </header>
          <CapabilitiesList />
        </div>
      </section>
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
            <p>We support global businesses that value technical precision, dependable supply and long-term manufacturing relationships.</p>
          </header>
          <div className="sector-cards">
            {industryCards.map(({ title, summary, photo, icon: Icon }) => (
              <article className="sector-card" key={photo}>
                <Image src={`/images/industry-cards/${photo}.webp`} alt="" width={560} height={200} />
                <div className="sector-card-copy">
                  <Icon aria-hidden="true" strokeWidth={1.5} />
                  <div>
                    <h3>{title}</h3>
                    <p>{summary}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Link className="section-link line-link" href="/machine-explorer">
            Inspect a machine assembly
          </Link>
        </div>
      </section>
      <section className="route section-pad" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">Our process</p>
              <h2 id="process-title">A disciplined path from requirement to reliable supply.</h2>
            </div>
            <Link className="line-link" href="/how-we-work">
              Explore our approach
            </Link>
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
              <Link className="line-link" href="/shop-floor">
                See process checks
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
            <Link className="section-link line-link" href="/insights">
              Insights library
            </Link>
          </header>
          <div className="notes">
            {notes.map((note, i) => (
              <details key={note.href} name="guides" open={i === 0}>
                <summary>{note.title}</summary>
                <p>{note.excerpt}</p>
                <Link className="line-link" href={note.href}>
                  {note.link}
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
          <Link className="line-link" href="/about">
            About Source In India
          </Link>
        </div>
      </section>
    </main>
  );
}
