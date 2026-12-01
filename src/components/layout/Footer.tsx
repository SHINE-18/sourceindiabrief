import Link from "next/link";
import { Lock } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/content/categories";
import { siteConfig } from "@/content/site-config";
import { IMAGE_COPYRIGHT_NOTICE } from "@/lib/image-protection";

export function Footer() {
  const { contact, social } = siteConfig;
  const hasAnyContact = Boolean(
    contact.email || contact.phone || contact.whatsapp || contact.address || social.linkedin
  );

  return (
    <footer className="border-t border-line-strong bg-ink-2 text-steel">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-6 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand + Confidentiality Note */}
          <div className="space-y-4 lg:col-span-4">
            <Logo variant="dark" />
            <p className="max-w-[38ch] text-sm leading-relaxed text-steel">
              {siteConfig.tagline}
            </p>
            <div className="rounded-[4px] border border-line-strong bg-ink p-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent-2">
                <Lock aria-hidden="true" className="h-3.5 w-3.5 text-accent" />
                <span>Confidential by default</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-steel">
                Engineering drawings and RFQs are stored privately. Access is restricted to the
                sourcing review team, with mutual NDA available prior to upload.
              </p>
            </div>
          </div>

          {/* 8 Categories */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-text">
              What We Source
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/what-we-source/${cat.slug}`}
                    className="inline-flex items-baseline gap-2 text-steel transition-colors hover:text-accent-2"
                  >
                    <span className="font-mono text-[11px] text-accent-2/75">{cat.code}</span>
                    <span>{cat.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-text">Platform</h2>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/services" className="hover:text-accent-2">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-accent-2">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/why-india" className="hover:text-accent-2">
                  Why India
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="hover:text-accent-2">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-accent-2">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent-2">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-2">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div className="space-y-6 lg:col-span-3">
            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-text">
                Enquiries
              </h2>
              {hasAnyContact ? (
                <ul className="mt-4 space-y-2 text-sm">
                  {contact.email ? (
                    <li>
                      <a href={`mailto:${contact.email}`} className="hover:text-accent-2">
                        {contact.email}
                      </a>
                    </li>
                  ) : null}
                  {contact.phone ? <li>{contact.phone}</li> : null}
                  {contact.whatsapp ? <li>WhatsApp: {contact.whatsapp}</li> : null}
                  {contact.address ? <li className="text-xs">{contact.address}</li> : null}
                  {social.linkedin ? (
                    <li>
                      <a
                        href={social.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-accent-2"
                      >
                        LinkedIn
                      </a>
                    </li>
                  ) : null}
                </ul>
              ) : (
                <p className="mt-3 text-xs leading-relaxed text-steel">
                  Submit drawings via our encrypted{" "}
                  <Link href="/submit-rfq" className="text-accent-2 underline underline-offset-4">
                    RFQ Desk
                  </Link>{" "}
                  or reach out through{" "}
                  <Link href="/contact" className="text-accent-2 underline underline-offset-4">
                    Contact
                  </Link>
                  .
                </p>
              )}
            </div>

            <div>
              <h2 className="font-mono text-xs uppercase tracking-[0.12em] text-text">Legal</h2>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs">
                <li>
                  <Link href="/privacy" className="hover:text-accent-2">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-accent-2">
                    Terms
                  </Link>
                </li>
                <li>
                  <Link href="/confidentiality" className="hover:text-accent-2">
                    Drawing Confidentiality
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-steel md:flex-row md:items-center md:justify-between">
          <p>{IMAGE_COPYRIGHT_NOTICE}</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.08em]">
            Drawing-Controlled Industrial Sourcing · India Export Desk
          </p>
        </div>
      </div>
    </footer>
  );
}

