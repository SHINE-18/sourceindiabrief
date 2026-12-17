import crypto from "node:crypto";

export function generateRfqReference(date = new Date()): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SII-RFQ-${yyyy}${mm}${dd}-${suffix}`;
}
