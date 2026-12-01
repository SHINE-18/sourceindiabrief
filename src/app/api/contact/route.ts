import { NextResponse } from "next/server";
import { z } from "zod";
import { sendEmailWithAdapter } from "@/lib/email/resend-adapter";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120),
  company: z.string().trim().min(2, "Please enter your company name").max(160),
  country: z.string().trim().min(2, "Please enter your country").max(100),
  email: z.string().trim().email("Please enter a valid work email"),
  message: z.string().trim().min(10, "Please share a brief message (min 10 characters)").max(3000),
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const { name, company, country, email, message } = parsed.data;
    const notifyTarget = process.env.RFQ_NOTIFY_EMAIL?.trim() || "desk@sourceinindia.com";

    const result = await sendEmailWithAdapter({
      to: notifyTarget,
      replyTo: email,
      subject: `[SourceInIndia Contact] ${company} (${country}) — ${name}`,
      html: `
        <h2>New Website Enquiry</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Company:</strong> ${escapeHtml(company)}</p>
        <p><strong>Country:</strong> ${escapeHtml(country)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <hr />
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
      text: `Name: ${name}\nCompany: ${company}\nCountry: ${country}\nEmail: ${email}\n\n${message}`,
    });

    return NextResponse.json({
      ok: true,
      mode: result.mode,
    });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { error: "Unable to send your message right now. Please try again shortly." },
      { status: 500 }
    );
  }
}

