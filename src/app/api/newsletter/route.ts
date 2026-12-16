import { notificationRecipient, sendEmailWithAdapter } from "@/lib/email/resend-adapter";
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
      if (process.env.NODE_ENV === "production") throw new Error("Email delivery unavailable");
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

    await sendEmailWithAdapter({
      to: notificationRecipient(),
      subject: "New SourceInIndia newsletter subscriber",
      text: "New market intelligence signup: " + email,
    });

    return NextResponse.json({ ok: true, mode: "resend-notify" });
  } catch {
    console.error("Newsletter route error");
    return NextResponse.json(
      { error: "Unable to complete signup right now. Please try again." },
      { status: 500 }
    );
  }
}

