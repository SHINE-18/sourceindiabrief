import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { capabilities } from "@/components/features/CapabilitiesList";
import { primaryNavItems, siteConfig } from "@/content/site-config";
import { IMAGE_COPYRIGHT_NOTICE } from "@/lib/image-protection";

const groups = [
  {
    label: "Main navigation",
    links: primaryNavItems.map(({ label, href }) => [label, href]),
  },
  {
    label: "Capabilities",
    links: capabilities.map(({ title }) => [
      title,
      `/#capability-${title.toLowerCase().replaceAll(" ", "-")}`,
    ]),
  },
  {
    label: "Company",
    links: [
      ["About", "/about"],
      ["Shop floor", "/shop-floor"],
      ["Contact", "/contact"],
    ],
  },
];

export function Footer() {
  const email = siteConfig.contact.email;
  return (
    <footer className="workshop-footer">
      <div className="site-width">
        <div className="footer-imprint">
          <Link href="/" aria-label="Source In India home">
            Source in <em>India.</em>
          </Link>
        </div>
        <div className="footer-directory">
          <div className="footer-enquiry">
            <h2>Have a part in mind?</h2>
            <Link className="footer-quote" href="/submit-rfq">
              Request a quote <ArrowUpRight size={20} aria-hidden="true" />
            </Link>
            {email && (
              <a className="footer-email" href={`mailto:${email}`}>
                {email}
              </a>
            )}
          </div>
          {groups.map(({ label, links }) => {
            const navigation = (
              <nav aria-label={`Footer ${label}`}>
              {links.map(([name, href]) => (
                <Link key={href} href={href}>
                  <span className="menu-reel"><span>{name}</span><span aria-hidden="true">{name}</span></span>
                </Link>
              ))}
              </nav>
            );
            return (
              <div key={label} className="footer-group">
                <div className="footer-group-desktop">
                  <h2>{label}</h2>
                  {navigation}
                </div>
                <details className="footer-group-mobile" name="footer-navigation">
                  <summary>{label}</summary>
                  {navigation}
                </details>
              </div>
            );
          })}
        </div>
        <div className="footer-legal">
          <p>{IMAGE_COPYRIGHT_NOTICE}</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/confidentiality">Drawing confidentiality</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
