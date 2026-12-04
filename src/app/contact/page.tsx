import type { Metadata } from "next";
import { Calendar, Mail, MapPin, Phone } from "lucide-react";
import { PageOpening } from "@/components/layout/PageOpening";
import { ContactForm } from "@/components/features/ContactForm";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/content/site-config";

export const metadata: Metadata = {
  title: "Contact SourceInIndia",
  description:
    "Reach the SourceInIndia engineering and procurement desk for NDA requests, supplier audit enquiries, or sourcing discussions.",
};

export default function ContactPage() {
  const { contact } = siteConfig;
  const hasDirectContact = Boolean(
    contact.email || contact.phone || contact.whatsapp || contact.address
  );

  return (
    <main id="main-content" className="flex-1">
      <PageOpening
        label="Contact"
        title="What do you need to build or source?"
        summary="Tell us about your application, quantities and timeline. We’ll help identify the next step. For a priced quotation, send your specification through the RFQ desk."
        image="/images/editorial/contact.webp"
        imageAlt="Machined flange beside an engineering drawing and pencil"
      />
      <section className="site-width py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Card variant="paper" className="bg-white p-4 sm:p-8 lg:p-10">
              <ContactForm />
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card variant="paper" className="p-6 space-y-4">
              <h2 className="font-display text-xl font-bold text-paper-ink">
                Have CAD or 2D drawings ready?
              </h2>
              <p className="text-sm text-paper-steel">
                Our 3-step RFQ Desk supports encrypted upload of STEP, IGES, DWG, DXF, and PDF
                files (up to 50 MB per file / 100 MB total).
              </p>
              <ButtonLink href="/submit-rfq" variant="primary" size="md">
                Open RFQ Desk
              </ButtonLink>
            </Card>

            {hasDirectContact ? (
              <Card variant="paper" className="p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-paper-ink">Direct Channels</h2>
                <ul className="space-y-2.5 text-sm text-paper-steel">
                  {contact.email ? (
                    <li className="flex items-center gap-2.5">
                      <Mail aria-hidden="true" className="h-4 w-4 text-accent-paper" />
                      <a href={`mailto:${contact.email}`} className="hover:text-paper-ink">
                        {contact.email}
                      </a>
                    </li>
                  ) : null}
                  {contact.phone ? (
                    <li className="flex items-center gap-2.5">
                      <Phone aria-hidden="true" className="h-4 w-4 text-accent-paper" />
                      <span>{contact.phone}</span>
                    </li>
                  ) : null}
                  {contact.whatsapp ? (
                    <li className="flex items-center gap-2.5">
                      <Phone aria-hidden="true" className="h-4 w-4 text-accent-paper" />
                      <span>WhatsApp: {contact.whatsapp}</span>
                    </li>
                  ) : null}
                  {contact.address ? (
                    <li className="flex items-start gap-2.5">
                      <MapPin aria-hidden="true" className="h-4 w-4 text-accent-paper shrink-0 mt-0.5" />
                      <span>{contact.address}</span>
                    </li>
                  ) : null}
                </ul>
              </Card>
            ) : null}

            {contact.calendarUrl ? (
              <Card variant="paper" className="p-6 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase text-accent-paper">
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  <span>Book a Sourcing Call</span>
                </div>
                <p className="text-sm text-paper-steel">
                  Schedule an introductory technical call with our engineering team.
                </p>
                <a
                  href={contact.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-[4px] border border-accent px-4 py-2 font-display text-sm font-semibold text-accent-paper hover:bg-accent-2/10"
                >
                  Open Booking Calendar
                </a>
              </Card>
            ) : null}
          </div>
        </div>
      </section>
    </main>
  );
}
