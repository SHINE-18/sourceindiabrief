import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";

const newsletterSchema = z.object({
  email: z.string().trim().email("Please enter a valid work email"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = newsletterSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid email address" },
        { status: 400 }
      );
    }

    const { email } = parsed.data;
    const apiKey = process.env.RESEND_API_KEY?.trim();
    const audienceId = process.env.RESEND_AUDIENCE_ID?.trim();

    if (!apiKey) {
      console.info("[MockNewsletterAdapter] Subscription recorded in dev:", { email });
      return NextResponse.json({ ok: true, mode: "mock" });
    }

    const resend = new Resend(apiKey);
    if (audienceId) {
      const { error } = await resend.contacts.create({
        email,
        audienceId,
        unsubscribed: false,
      });
      if (error) {
        throw new Error(`Resend audience error: ${error.message}`);
      }
      return NextResponse.json({ ok: true, mode: "resend-audience" });
    }

    const notifyEmail = process.env.RFQ_NOTIFY_EMAIL?.trim();
    const fromEmail =
      process.env.RFQ_FROM_EMAIL?.trim() || "SourceInIndia Desk <noreply@sourceinindia.com>";
    if (notifyEmail) {
      await resend.emails.send({
        from: fromEmail,
        to: notifyEmail,
        subject: `[SourceInIndia Market Intelligence] New Subscriber: ${email}`,
        text: `New market intelligence signup: ${email}`,
      });
    }

    return NextResponse.json({ ok: true, mode: "resend-notify" });
  } catch (err) {
    console.error("Newsletter route error:", err);
    return NextResponse.json(
      { error: "Unable to complete signup right now. Please try again." },
      { status: 500 }
    );
  }
}

