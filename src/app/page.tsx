import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { CapabilityIndex } from "@/components/features/CapabilityIndex";
import { HeroSlideshow } from "@/components/features/HeroSlideshow";
import { RfqForm } from "@/components/features/RfqForm";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { sourcingNotes } from "@/content/sourcing-notes";
import { shopFloorOperations } from "@/content/shop-floor";
import { getAllInsights } from "@/lib/insights";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";
import "@/styles/home.css";

const steps = [
  ["Discover", "Understand the application, budget, quantities and delivery requirements."],
  ["Engineer", "Review materials, tolerances and how the part will be made before suppliers quote."],
  ["Qualify", "Assess the shop’s equipment and process capability, then select a manufacturing partner."],
  ["Produce", "Coordinate production, quality checks and delivery against the order."],
  ["Improve", "Use inspection results and delivery feedback to improve the next order."],
];

export default function HomePage() {
  const posts = getAllInsights().slice(0, 3);
  const notes = posts.length
    ? posts.map((p) => ({ ...p, href: `/insights/${p.slug}`, link: "Read article" }))
    : sourcingNotes;
  return (
    <main id="main-content" className="workshop">
      <section className="welder-opening" id="top" aria-labelledby="hero-heading">
        <HeroSlideshow />
        <div className="welder-brand"><Logo /></div>
        <div className="welder-copy">
          <h1 id="hero-heading">India’s strength.<br />Your advantage.</h1>
          <p>We help international buyers source engineered parts and complete assemblies from India. Our team reviews your requirements, selects manufacturing partners and coordinates production and inspection.</p>
          <a className="button button-brass" href="#rfq">Request a quote <ArrowUpRight size={19} aria-hidden="true" /></a>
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

      <section className="shop-floor" id="manufacturing" aria-labelledby="shop-title">
        <div className="wrap">
          <header className="section-head">
            <h2 id="shop-title">On the shop floor.</h2>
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

      <section className="services section-pad" id="services" aria-labelledby="services-title">
        <div className="wrap service-spread">
          <header>
            <p className="eyebrow">Services</p>
            <h2 id="services-title">
              Behind the
              <br />
              purchase order.
            </h2>
            <Link className="section-link line-link" href="/services">
              All services
            </Link>
          </header>
          <dl className="services-ledger">
            {services.map((s) => (
              <div key={s.slug}>
                <dt>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </dt>
                <dd>{s.summary}</dd>
              </div>
            ))}
          </dl>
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
              <h2 id="industries-title">Where the parts work.</h2>
            </div>
            <p>Select an application to explore its equipment and component families.</p>
          </header>
          <div className="industry-list">
            {industries.map((ind) => (
              <Link href={`/industries/${ind.slug}`} key={ind.slug}>
                <strong>{ind.title}</strong>
                <span>{ind.summary}</span>
              </Link>
            ))}
          </div>
          <Link className="section-link line-link" href="/machine-explorer">
            Inspect a machine assembly
          </Link>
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
          <p className="eyebrow">Why India</p>
          <h2 id="india-title">
            From foundry
            <br />
            to finishing shop.
          </h2>
          <p>
            India’s foundries, machine shops and fabricators give buyers several ways to make the
            same part. We use your drawing, volumes and inspection needs to identify which
            manufacturing route fits.
          </p>
          <Link className="line-link" href="/why-india">
            Explore manufacturing in India
          </Link>
        </div>
      </section>
      <section className="route section-pad" id="process" aria-labelledby="process-title">
        <div className="wrap">
          <header className="section-head">
            <div>
              <p className="eyebrow">How we work</p>
              <h2 id="process-title">Drawing to dispatch.</h2>
            </div>
            <Link className="line-link" href="/how-we-work">
              See the detailed workflow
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
      <section className="rfq section-pad" id="rfq" aria-labelledby="rfq-title">
        <div className="wrap rfq-spread">
          <header>
            <p className="eyebrow">Request for quotation</p>
            <h2 id="rfq-title">
              Send your
              <br />
              requirement.
            </h2>
            <p>
              Start with a drawing, a replacement part or an assembly brief. Attach files in the
              final step or request an NDA before sharing them.
            </p>
            <Link className="line-link" href="/confidentiality">
              How we handle drawings
            </Link>
          </header>
          <RfqForm embedded />
        </div>
      </section>
    </main>
  );
}
