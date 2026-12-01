export interface TurnstileVerificationResult {
  success: boolean;
  mode: "turnstile" | "mock";
  error?: string;
}

/**
 * Verifies Cloudflare Turnstile response when TURNSTILE_SECRET_KEY is configured.
 * When keys are omitted (local dev), skips external verification gracefully.
 */
export async function verifyTurnstileToken(
  token: string,
  remoteIp?: string
): Promise<TurnstileVerificationResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();

  if (!secret) {
    return { success: true, mode: "mock" };
  }

  if (!token || token.trim().length < 5) {
    return {
      success: false,
      mode: "turnstile",
      error: "Please complete the verification check before submitting.",
    };
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secret);
    formData.append("response", token);
    if (remoteIp) formData.append("remoteip", remoteIp);

    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    });

    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!data.success) {
      return {
        success: false,
        mode: "turnstile",
        error: "Verification check expired or failed. Please try again.",
      };
    }

    return { success: true, mode: "turnstile" };
  } catch (err) {
    console.error("Turnstile verification error:", err);
    return {
      success: false,
      mode: "turnstile",
      error: "Unable to verify anti-spam token. Please try again.",
    };
  }
}

