import type { Metadata } from "next";
import { ArrowRight, Compass, Lock, ShieldCheck } from "lucide-react";
import { BlueprintGrid } from "@/components/blueprint/BlueprintGrid";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About Us — Drawing-Controlled Sourcing",
  description:
    "Our mission and engineering-led sourcing approach connecting overseas industrial buyers with qualified Indian manufacturers.",
};

interface TeamMemberSlot {
  name: string;
  role: string;
  bio: string;
}

// TODO_CONFIRM: keep empty until client provides verified team profiles
const teamMembers: TeamMemberSlot[] = [];

// DRAFT_COPY
const principles = [
  {
    icon: Compass,
    title: "Drawing-first discipline",
    detail:
      "Every RFQ starts with engineering specifications, material standards, and GD&T datums—never vague catalogue guesswork.",
  },
  {
    icon: ShieldCheck,
    title: "Verification before dispatch",
    detail:
      "Supplier qualification, first-article checks, and pre-shipment inspections catch errors on the Indian shop floor rather than at your receiving bay.",
  },
  {
    icon: Lock,
    title: "Confidentiality by default",
    detail:
      "Buyer drawings and BOM packages are held privately and shared strictly with audited manufacturers under non-disclosure terms.",
  },
];

export default function AboutPage() {
  return (
    <main id="main-content" className="flex-1">
      <section className="editorial-opening surface-paper">
        <BlueprintGrid variant="dark" className="editorial-backdrop backdrop-equipment" />
        <div className="editorial-copy space-y-5">
          <h1 className="max-w-3xl font-display text-4xl font-medium leading-[1.12] tracking-[-0.025em] text-paper-ink sm:text-5xl">
            Built for engineers and buyers sourcing real hardware from India
          </h1>
          <p className="max-w-[55ch] text-base leading-relaxed text-paper-steel sm:text-lg">
            SourceInIndia bridges overseas OEMs, plant operators, and aftermarket distributors with
            qualified Indian foundries, machine shops, fabricators, and assembly builders—acting as
            your technical eyes and accountability partner on the ground.
          </p>
        </div>
      </section>

      <section className="site-width py-16 md:py-20 space-y-14">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {principles.map((p) => {
            const Icon = p.icon;
            return (
              <Card key={p.title} variant="paper" cornerMarks className="p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-[2px] border border-line-paper bg-white text-accent-paper">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-paper-ink">{p.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-paper-steel">{p.detail}</p>
              </Card>
            );
          })}
        </div>

        {/* Team slots hidden cleanly until real verified bios are supplied */}
        {teamMembers.length > 0 ? (
          <div className="space-y-6">
            <h2 className="font-display text-2xl font-bold text-paper-ink">Leadership &amp; Engineering</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {teamMembers.map((member) => (
                <Card key={member.name} variant="paper">
                  <h3 className="font-display text-lg font-bold text-paper-ink">{member.name}</h3>
                  <p className="font-mono text-xs text-accent-paper">{member.role}</p>
                  <p className="mt-2 text-sm text-paper-steel">{member.bio}</p>
                </Card>
              ))}
            </div>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[4px] border border-line-paper bg-paper p-8">
          <div>
            <h2 className="font-display text-2xl font-bold text-paper-ink">
              Discuss a component package or supplier audit
            </h2>
            <p className="mt-1 text-sm text-paper-steel">
              Send drawings directly through our RFQ Desk or initiate a general enquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/contact" variant="secondary" surface="paper">
              Contact Us
            </ButtonLink>
            <ButtonLink href="/submit-rfq" variant="primary">
              Submit RFQ
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </section>
    </main>
  );
}
