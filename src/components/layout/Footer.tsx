import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/content/site-config";
import { IMAGE_COPYRIGHT_NOTICE } from "@/lib/image-protection";

const groups = [
  {
    label: "Capabilities",
    links: [
      ["What we source", "/what-we-source"],
      ["Services", "/services"],
      ["Shop floor", "/shop-floor"],
      ["Industries", "/industries"],
    ],
  },
  {
    label: "Company",
    links: [
      ["About", "/about"],
      ["Why India", "/why-india"],
      ["How we work", "/how-we-work"],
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
          {groups.map(({ label, links }) => (
            <nav key={label} aria-label={`Footer ${label}`}>
              <h2>{label}</h2>
              {links.map(([name, href]) => (
                <Link key={href} href={href}>
                  {name}
                </Link>
              ))}
            </nav>
          ))}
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
