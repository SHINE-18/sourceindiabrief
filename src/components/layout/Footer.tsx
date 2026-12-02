import Link from "next/link";
import { ChevronDown, Lock } from "lucide-react";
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
    <footer className="site-footer surface-paper border-t border-line-paper text-paper-steel">
      <div className="site-width">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo variant="paper" />
            <p>{siteConfig.tagline}</p>
            <details>
              <summary>
                <Lock size={15} aria-hidden="true" />
                Confidential by default
                <ChevronDown size={14} aria-hidden="true" />
              </summary>
              <p>
                Engineering drawings and RFQs are stored privately. Access is restricted to the
                sourcing review team, with mutual NDA available prior to upload.
              </p>
            </details>
          </div>

          {/* 8 Categories */}
          <div>
            <h2>What we source</h2>
            <ul>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/what-we-source/${cat.slug}`} className="hover:text-accent-paper">
                    {cat.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h2>Company</h2>
            <ul>
              <li>
                <Link href="/services" className="hover:text-accent-paper">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/industries" className="hover:text-accent-paper">
                  Industries
                </Link>
              </li>
              <li>
                <Link href="/why-india" className="hover:text-accent-paper">
                  Why India
                </Link>
              </li>
              <li>
                <Link href="/how-we-work" className="hover:text-accent-paper">
                  How We Work
                </Link>
              </li>
              <li>
                <Link href="/insights" className="hover:text-accent-paper">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-accent-paper">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-accent-paper">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Legal */}
          <div>
            <h2>Enquiries</h2>
            {hasAnyContact ? (
              <ul>
                {contact.email ? (
                  <li>
                    <a href={`mailto:${contact.email}`} className="hover:text-accent-paper">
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
                      className="hover:text-accent-paper"
                    >
                      LinkedIn
                    </a>
                  </li>
                ) : null}
              </ul>
            ) : (
              <p className="mt-4 max-w-[31ch] text-[0.95rem] leading-relaxed">
                Submit drawings via our encrypted{" "}
                <Link href="/submit-rfq" className="text-accent-paper underline underline-offset-4">
                  RFQ Desk
                </Link>{" "}
                or reach out through{" "}
                <Link href="/contact" className="text-accent-paper underline underline-offset-4">
                  Contact
                </Link>
                .
              </p>
            )}
          </div>
        </div>
        <div className="footer-base">
          <p>{IMAGE_COPYRIGHT_NOTICE}</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/confidentiality">Drawing confidentiality</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
