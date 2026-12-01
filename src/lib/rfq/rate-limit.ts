import crypto from "node:crypto";

interface RateWindow {
  timestamps: number[];
}

const WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_REQUESTS_PER_WINDOW = 5;

const ipBuckets = new Map<string, RateWindow>();

export function extractClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "127.0.0.1";
}

export function hashIpAddress(ip: string): string {
  const salt = process.env.SUPABASE_SERVICE_ROLE_KEY?.slice(0, 16) || "sii-rfq-ip-salt";
  return crypto.createHash("sha256").update(`${salt}:${ip}`).digest("hex");
}

/**
 * In-memory hourly IP limiter (5 submissions / hour per hashed IP).
 * Returns whether the submission is permitted plus remaining quota.
 */
export function checkRfqRateLimit(ipHash: string): { allowed: boolean; remaining: number } {
  const now = Date.now();
  const cutoff = now - WINDOW_MS;
  const existing = ipBuckets.get(ipHash);
  const recent = existing ? existing.timestamps.filter((t) => t > cutoff) : [];

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    ipBuckets.set(ipHash, { timestamps: recent });
    return { allowed: false, remaining: 0 };
  }

  recent.push(now);
  ipBuckets.set(ipHash, { timestamps: recent });
  return { allowed: true, remaining: MAX_REQUESTS_PER_WINDOW - recent.length };
}

