import { NextResponse } from "next/server";
import { notificationRecipient, sendEmailWithAdapter } from "@/lib/email/resend-adapter";
import { checkRfqRateLimit, extractClientIp, hashIpAddress } from "@/lib/rfq/rate-limit";
import { rfqSubmissionSchema } from "@/lib/rfq/schema";
import { generateRfqReference } from "@/lib/rfq/reference";
import { verifyTurnstileToken } from "@/lib/rfq/turnstile";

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
    const rawIp = extractClientIp(request);
    const ipHash = hashIpAddress(rawIp);

    const rate = checkRfqRateLimit(ipHash);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          error:
            "Hourly RFQ submission limit reached from this network. Please wait before submitting another request.",
        },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = rfqSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message || "Please review highlighted fields.",
          fieldErrors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (data.files.length) {
      return NextResponse.json({ error: "Please arrange drawing transfer separately after submitting your RFQ." }, { status: 400 });
    }

    if (!process.env.RESEND_API_KEY?.trim() || !process.env.RFQ_FROM_EMAIL?.trim() ||
        (process.env.NODE_ENV === "production" && !process.env.TURNSTILE_SECRET_KEY?.trim())) {
      return NextResponse.json(
        { error: "Online RFQ submission is temporarily unavailable. Your inputs are preserved. You can reach us at hello@sourceinindia.in." },
        { status: 503 }
      );
    }

    const turnstile = await verifyTurnstileToken(data.turnstileToken, rawIp);
    if (!turnstile.success) {
      return NextResponse.json(
        { error: turnstile.error || "Anti-spam verification failed." },
        { status: 400 }
      );
    }

    const internalEmail = notificationRecipient();
    const reference = generateRfqReference();

    // 1. Internal notification email
    await sendEmailWithAdapter({
      to: internalEmail,
      replyTo: data.email,
      subject: `[${reference}] New RFQ — ${data.company} (${data.country})`,
      html: `
        <h2>New RFQ Received: ${escapeHtml(reference)}</h2>
        <p><strong>Contact:</strong> ${escapeHtml(data.name)} (${escapeHtml(data.role || "Role N/A")}) — ${escapeHtml(data.email)} ${data.phone ? `· ${escapeHtml(data.phone)}` : ""}</p>
        <p><strong>Company / Country:</strong> ${escapeHtml(data.company)} (${escapeHtml(data.country)})</p>
        <p><strong>Categories:</strong> ${escapeHtml(data.categories.join(", "))}</p>
        <p><strong>First-Order Qty:</strong> ${escapeHtml(data.qty_first)} | <strong>Annual Qty:</strong> ${escapeHtml(data.qty_annual || "N/A")}</p>
        <p><strong>Destination:</strong> ${escapeHtml(data.dest_country)} | <strong>Required By:</strong> ${escapeHtml(data.required_by || "Not stated")}</p>
        <p><strong>Material:</strong> ${escapeHtml(data.material || "Not specified")}</p>
        <p><strong>Standards / Certs:</strong> ${escapeHtml(data.standards || "Not specified")}</p>
        <p><strong>NDA Requested Before File Share:</strong> ${data.nda_requested ? "YES" : "No"}</p>
        <hr />
        <h3>Description</h3>
        <p>${escapeHtml(data.description).replace(/\n/g, "<br />")}</p>
        ${data.notes ? `<h3>Additional Notes</h3><p>${escapeHtml(data.notes).replace(/\n/g, "<br />")}</p>` : ""}
        ${data.basket.length > 0 ? `<h3>Basket Items</h3><ul>${data.basket.map((b) => `<li>${escapeHtml(b.label)} (${escapeHtml(b.categorySlug)})</li>`).join("")}</ul>` : ""}
      `,
    });

    // 2. Buyer auto-confirmation email
    const confirmationSent = await sendEmailWithAdapter({
      to: data.email,
      replyTo: "hello@sourceinindia.in",
      subject: `RFQ Confirmation ${reference} — SourceInIndia`,
      html: `
        <h2>Thank you for submitting your RFQ</h2>
        <p>Your enquiry reference is <strong>${escapeHtml(reference)}</strong>.</p>
        <p>Our sourcing engineers are reviewing your scope (${escapeHtml(data.categories.join(", "))}) and will review material, drawing tolerances, and qualified supplier routing.</p>
        <ol>
          <li><strong>Drawing & Feasibility Audit:</strong> We confirm tolerance clarity, alloy grade, and any DFM questions.</li>
          <li><strong>${data.nda_requested ? "NDA Execution & Drawing Intake" : "Qualified Supplier Shortlist"}:</strong> ${data.nda_requested ? "We will forward a mutual NDA prior to collecting sensitive CAD files." : "Drawings are released strictly on a need-to-quote basis to audited plants."}</li>
          <li><strong>Commercial & Tooling Breakdown:</strong> Clear piece price, pattern/tooling terms, and inspection checkpoints.</li>
        </ol>
        <p>Please reply to this email quoting <strong>${escapeHtml(reference)}</strong> if you need to add updated revisions.</p>
      `,
    }).then((result) => result.mode === "resend").catch(() => {
      console.error("RFQ buyer confirmation failed");
      return false;
    });

    return NextResponse.json({
      reference,
      confirmationSent,
    });
  } catch {
    console.error("RFQ submission error");
    return NextResponse.json(
      { error: "Unable to process your RFQ submission right now. Your inputs remain intact—please retry." },
      { status: 500 }
    );
  }
}

