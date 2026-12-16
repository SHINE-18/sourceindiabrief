import { Resend } from "resend";

export function notificationRecipient(): string {
  const recipient = process.env.RFQ_NOTIFY_EMAIL?.trim();
  if (!recipient || !/^[^\s@,;<>]+@[^\s@,;<>]+$/.test(recipient)) {
    throw new Error("Invalid notification configuration");
  }
  if (process.env.NODE_ENV === "production" && !process.env.RESEND_API_KEY?.trim()) {
    throw new Error("Email delivery unavailable");
  }
  return recipient;
}

export interface OutboundEmailPayload {
  to: string | string[];
  subject: string;
  html?: string;
  text?: string;
  replyTo?: string;
}

export interface EmailSendResult {
  mode: "resend" | "mock";
  id: string;
}

// Only simulate email outside production.
export async function sendEmailWithAdapter(
  payload: OutboundEmailPayload
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RFQ_FROM_EMAIL?.trim() || "SourceInIndia Desk <noreply@sourceinindia.in>";

  if (!apiKey) {
    if (process.env.NODE_ENV === "production") throw new Error("Email delivery unavailable");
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
    html: payload.html ?? "",
    text: payload.text,
    replyTo: payload.replyTo,
  });

  if (error) {
    throw new Error("Email delivery failed");
  }

  return {
    mode: "resend",
    id: data?.id ?? `resend-${Date.now()}`,
  };
}

