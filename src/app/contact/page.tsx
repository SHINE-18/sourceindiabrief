import type { Metadata } from "next";
import { Calendar, Lock, Mail, MapPin, Phone } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { PartLabel } from "@/components/blueprint/PartLabel";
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
      <section className="relative overflow-hidden border-b border-line-strong py-16 md:py-24">
        <BlueprintGrid variant="dark" />
        <div className="relative mx-auto max-w-[1320px] px-5 sm:px-6 space-y-5">
          <PartLabel code="CONTACT-DESK" label="GENERAL & NDA ENQUIRIES" />
          <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Contact Us
          </h1>
          <p className="max-w-[65ch] text-base leading-relaxed text-steel sm:text-lg">
            Use this form for general questions, pre-RFQ NDA requests, or supplier audit scopes. If
            you already have drawings ready to quote, submit them directly via the encrypted RFQ
            Desk.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-5 sm:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Card variant="dark" cornerMarks className="p-6 sm:p-8">
              <ContactForm />
            </Card>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <Card variant="raised" cornerMarks className="p-6 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.1em] text-accent">
                <Lock aria-hidden="true" className="h-4 w-4" />
                <span>Drawing-Controlled Quote Intake</span>
              </div>
              <h2 className="font-display text-xl font-bold text-text">
                Have CAD or 2D drawings ready?
              </h2>
              <p className="text-sm text-steel">
                Our 3-step RFQ Desk supports encrypted upload of STEP, IGES, DWG, DXF, and PDF
                files (up to 50 MB per file / 100 MB total).
              </p>
              <ButtonLink href="/submit-rfq" variant="primary" size="md">
                Open RFQ Desk
              </ButtonLink>
            </Card>

            {hasDirectContact ? (
              <Card variant="dark" className="p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-text">Direct Channels</h2>
                <ul className="space-y-2.5 text-sm text-steel">
                  {contact.email ? (
                    <li className="flex items-center gap-2.5">
                      <Mail aria-hidden="true" className="h-4 w-4 text-accent-2" />
                      <a href={`mailto:${contact.email}`} className="hover:text-text">
                        {contact.email}
                      </a>
                    </li>
                  ) : null}
                  {contact.phone ? (
                    <li className="flex items-center gap-2.5">
                      <Phone aria-hidden="true" className="h-4 w-4 text-accent-2" />
                      <span>{contact.phone}</span>
                    </li>
                  ) : null}
                  {contact.whatsapp ? (
                    <li className="flex items-center gap-2.5">
                      <Phone aria-hidden="true" className="h-4 w-4 text-accent" />
                      <span>WhatsApp: {contact.whatsapp}</span>
                    </li>
                  ) : null}
                  {contact.address ? (
                    <li className="flex items-start gap-2.5">
                      <MapPin aria-hidden="true" className="h-4 w-4 text-accent-2 shrink-0 mt-0.5" />
                      <span>{contact.address}</span>
                    </li>
                  ) : null}
                </ul>
              </Card>
            ) : null}

            {contact.calendarUrl ? (
              <Card variant="dark" className="p-6 space-y-3">
                <div className="flex items-center gap-2 font-mono text-xs uppercase text-accent-2">
                  <Calendar aria-hidden="true" className="h-4 w-4" />
                  <span>Book a Sourcing Call</span>
                </div>
                <p className="text-sm text-steel">
                  Schedule an introductory technical call with our engineering team.
                </p>
                <a
                  href={contact.calendarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center rounded-[4px] border border-accent-2 px-4 py-2 font-display text-sm font-semibold text-accent-2 hover:bg-accent-2/10"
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
