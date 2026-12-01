import { Resend } from "resend";

export interface OutboundEmailPayload {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

export interface EmailSendResult {
  mode: "resend" | "mock";
  id: string;
}

/**
 * Sends transactional email via Resend when configured, or falls back safely
 * to a console-logged mock adapter in development / unconfigured environments.
 */
export async function sendEmailWithAdapter(
  payload: OutboundEmailPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RFQ_FROM_EMAIL?.trim() || "SourceInIndia Desk <noreply@sourceinindia.com>";

  if (!apiKey) {
    console.info("[MockEmailAdapter] RESEND_API_KEY not set — simulated email dispatch:", {
      to: payload.to,
      subject: payload.subject,
      replyTo: payload.replyTo,
    });
    return {
      mode: "mock",
      id: `mock-${Date.now()}`,
    };
  }

  const resend = new Resend(apiKey);
  const { data, error } = await resend.emails.send({
    from,
    to: payload.to,
    subject: payload.subject,
    html: payload.html,
    text: payload.text,
    replyTo: payload.replyTo,
  });

  if (error) {
    throw new Error(`Resend error: ${error.message}`);
  }

  return {
    mode: "resend",
    id: data?.id ?? `resend-${Date.now()}`,
  };
}

