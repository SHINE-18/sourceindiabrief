import crypto from "node:crypto";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { RfqFileDescriptor, RfqSubmissionInput } from "./schema";

const RFQ_BUCKET = "rfq-files";
const SIGNED_DOWNLOAD_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

function getSupabaseAdmin(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL?.trim();
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

export function sanitizeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
}

export function generateRfqReference(date = new Date()): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, "0");
  const dd = String(date.getUTCDate()).padStart(2, "0");
  const suffix = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `SII-RFQ-${yyyy}${mm}${dd}-${suffix}`;
}

export interface SignedUploadTarget {
  name: string;
  key: string;
  signedUrl: string | null;
  mode: "supabase" | "mock";
}

export async function createSignedUploadTargets(
  files: Array<{ name: string; size: number }>
): Promise<SignedUploadTarget[]> {
  const client = getSupabaseAdmin();
  const batchPrefix = `${new Date().toISOString().slice(0, 10)}/${crypto.randomUUID()}`;

  if (!client) {
    return files.map((file) => {
      const safeName = sanitizeFileName(file.name);
      return {
        name: file.name,
        key: `mock/${batchPrefix}/${safeName}`,
        signedUrl: null,
        mode: "mock",
      };
    });
  }

  const results: SignedUploadTarget[] = [];
  for (const file of files) {
    const safeName = sanitizeFileName(file.name);
    const key = `${batchPrefix}/${safeName}`;
    const { data, error } = await client.storage.from(RFQ_BUCKET).createSignedUploadUrl(key);
    if (error || !data?.signedUrl) {
      throw new Error(`Failed to create upload URL for ${file.name}: ${error?.message ?? "unknown"}`);
    }
    results.push({
      name: file.name,
      key,
      signedUrl: data.signedUrl,
      mode: "supabase",
    });
  }

  return results;
}

export interface StoredFileLink {
  name: string;
  size: number;
  key: string;
  signedDownloadUrl: string | null;
}

export async function persistRfqRecord(
  input: RfqSubmissionInput,
  ipHash: string
): Promise<{
  reference: string;
  mode: "supabase" | "mock";
  fileLinks: StoredFileLink[];
}> {
  const client = getSupabaseAdmin();
  const reference = generateRfqReference();

  if (!client) {
    console.info("[MockRfqAdapter] SUPABASE_* env vars missing — simulated RFQ insert:", {
      reference,
      company: input.company,
      categories: input.categories,
      fileCount: input.files.length,
    });
    return {
      reference,
      mode: "mock",
      fileLinks: input.files.map((f) => ({
        name: f.name,
        size: f.size,
        key: f.key,
        signedDownloadUrl: null,
      })),
    };
  }

  const { error: insertError } = await client.from("rfq_submissions").insert({
    reference,
    name: input.name,
    company: input.company,
    role: input.role || null,
    country: input.country,
    email: input.email,
    phone: input.phone || null,
    categories: input.categories,
    description: input.description,
    material: input.material || null,
    qty_first: input.qty_first,
    qty_annual: input.qty_annual || null,
    dest_country: input.dest_country,
    required_by: input.required_by || null,
    standards: input.standards || null,
    notes: input.notes || null,
    basket: input.basket,
    files: input.files,
    nda_requested: input.nda_requested,
    consent: input.consent,
    status: "new",
    ip_hash: ipHash,
  });

  if (insertError) {
    throw new Error(`Supabase insert error: ${insertError.message}`);
  }

  const fileLinks: StoredFileLink[] = [];
  for (const f of input.files as RfqFileDescriptor[]) {
    const { data } = await client.storage
      .from(RFQ_BUCKET)
      .createSignedUrl(f.key, SIGNED_DOWNLOAD_TTL_SECONDS);

    fileLinks.push({
      name: f.name,
      size: f.size,
      key: f.key,
      signedDownloadUrl: data?.signedUrl ?? null,
    });
  }

  return { reference, mode: "supabase", fileLinks };
}

