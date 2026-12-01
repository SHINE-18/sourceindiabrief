import { z } from "zod";
import { categories } from "@/content/categories";
import type { CategorySlug } from "@/content/types";

z.config({ jitless: true });

export const RFQ_ACCEPTED_EXTENSIONS = [
  "pdf",
  "dwg",
  "dxf",
  "step",
  "stp",
  "iges",
  "igs",
  "zip",
  "png",
  "jpg",
] as const;

export const RFQ_MAX_FILE_BYTES = 50 * 1024 * 1024; // 50 MB
export const RFQ_MAX_TOTAL_BYTES = 100 * 1024 * 1024; // 100 MB
export const RFQ_MAX_FILES = 10;

const validCategorySlugs = categories.map((c) => c.slug) as [CategorySlug, ...CategorySlug[]];

export function getFileExtension(fileName: string): string {
  const parts = fileName.trim().toLowerCase().split(".");
  return parts.length > 1 ? parts[parts.length - 1] : "";
}

export function isAcceptedRfqFile(fileName: string): boolean {
  const ext = getFileExtension(fileName);
  return (RFQ_ACCEPTED_EXTENSIONS as readonly string[]).includes(ext);
}

export const rfqFileDescriptorSchema = z.object({
  key: z.string().trim().min(1).max(400),
  name: z
    .string()
    .trim()
    .min(1)
    .max(255)
    .refine(isAcceptedRfqFile, "Unsupported file extension"),
  size: z
    .number()
    .int()
    .positive("Empty files cannot be uploaded")
    .max(RFQ_MAX_FILE_BYTES, "File exceeds 50 MB limit"),
});

export const uploadUrlRequestSchema = z.object({
  files: z
    .array(
      z.object({
        name: z
          .string()
          .trim()
          .min(1)
          .max(255)
          .refine(isAcceptedRfqFile, "Accepted types: pdf, dwg, dxf, step, stp, iges, igs, zip, png, jpg"),
        size: z
          .number()
          .int()
          .positive("File must not be empty")
          .max(RFQ_MAX_FILE_BYTES, "Each file must be 50 MB or less"),
        type: z.string().max(150).optional(),
      })
    )
    .min(1, "Select at least one file")
    .max(RFQ_MAX_FILES, `Maximum ${RFQ_MAX_FILES} files allowed`)
    .refine(
      (list) => list.reduce((sum, item) => sum + item.size, 0) <= RFQ_MAX_TOTAL_BYTES,
      "Total file size must not exceed 100 MB"
    ),
});

export const rfqBasketItemSchema = z.object({
  id: z.string().trim().min(1).max(120),
  type: z.enum(["category", "part"]),
  label: z.string().trim().min(1).max(200),
  categorySlug: z.enum(validCategorySlugs),
});

export const rfqSubmissionSchema = z
  .object({
    // Step 1
    name: z.string().trim().min(2, "Full name is required").max(120),
    company: z.string().trim().min(2, "Company name is required").max(160),
    role: z.string().trim().max(120).optional().default(""),
    country: z.string().trim().min(2, "Country is required").max(100),
    email: z.string().trim().email("Enter a valid work email"),
    phone: z.string().trim().max(60).optional().default(""),

    // Step 2
    categories: z
      .array(z.enum(validCategorySlugs))
      .min(1, "Select at least one component category"),
    description: z
      .string()
      .trim()
      .min(10, "Please describe the component or assembly (min 10 characters)")
      .max(4000),
    material: z.string().trim().max(240).optional().default(""),
    qty_first: z.string().trim().min(1, "First-order quantity is required").max(120),
    qty_annual: z.string().trim().max(120).optional().default(""),
    dest_country: z.string().trim().min(2, "Destination country is required").max(100),
    required_by: z.string().trim().max(60).optional().default(""),
    standards: z.string().trim().max(400).optional().default(""),
    basket: z.array(rfqBasketItemSchema).max(40).optional().default([]),

    // Step 3
    files: z
      .array(rfqFileDescriptorSchema)
      .max(RFQ_MAX_FILES, `Maximum ${RFQ_MAX_FILES} files allowed`)
      .refine(
        (list) => list.reduce((sum, item) => sum + item.size, 0) <= RFQ_MAX_TOTAL_BYTES,
        "Combined uploaded files exceed 100 MB limit"
      )
      .optional()
      .default([]),
    notes: z.string().trim().max(2500).optional().default(""),
    nda_requested: z.boolean().optional().default(false),
    consent: z.literal(true, {
      error: "Please confirm consent to process your enquiry data",
    }),
    turnstileToken: z.string().optional().default(""),
  });

export type RfqSubmissionInput = z.infer<typeof rfqSubmissionSchema>;
export type RfqFileDescriptor = z.infer<typeof rfqFileDescriptorSchema>;

