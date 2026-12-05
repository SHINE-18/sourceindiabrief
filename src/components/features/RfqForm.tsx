"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileUp,
  Lock,
  RefreshCw,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { useToastStore } from "@/components/ui/Toast";
import { categories } from "@/content/categories";
import type { BasketItem, CategorySlug } from "@/content/types";
import { cn } from "@/lib/cn";
import { trackAnalyticsEvent } from "@/lib/analytics/events";
import { useRfqBasketStore } from "@/lib/rfq/basket-store";
import {
  isAcceptedRfqFile,
  RFQ_ACCEPTED_EXTENSIONS,
  RFQ_MAX_FILE_BYTES,
  RFQ_MAX_FILES,
  RFQ_MAX_TOTAL_BYTES,
  rfqSubmissionSchema,
} from "@/lib/rfq/schema";
import { RfqQualityMeter } from "./RfqQualityMeter";
import { TurnstileWidget } from "./TurnstileWidget";

const DRAFT_STORAGE_KEY = "sii-rfq-draft-v1";

interface UploadItemState {
  localId: string;
  file: File;
  name: string;
  size: number;
  status: "uploading" | "done" | "error";
  progress: number;
  key?: string;
  error?: string;
}

interface DraftFields {
  name: string;
  company: string;
  role: string;
  country: string;
  email: string;
  phone: string;
  categories: CategorySlug[];
  description: string;
  material: string;
  qty_first: string;
  qty_annual: string;
  dest_country: string;
  required_by: string;
  standards: string;
  notes: string;
  nda_requested: boolean;
  consent: boolean;
}

const initialDraft: DraftFields = {
  name: "",
  company: "",
  role: "",
  country: "",
  email: "",
  phone: "",
  categories: [],
  description: "",
  material: "",
  qty_first: "",
  qty_annual: "",
  dest_country: "",
  required_by: "",
  standards: "",
  notes: "",
  nda_requested: false,
  consent: false,
};

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function uploadFileWithProgress(
  url: string,
  file: File,
  onProgress: (pct: number) => void
): Promise<void> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url, true);
    xhr.setRequestHeader("Content-Type", file.type || "application/octet-stream");
    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable) {
        onProgress(Math.min(99, Math.round((e.loaded / e.total) * 100)));
      }
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress(100);
        resolve();
      } else {
        reject(new Error(`Storage upload returned HTTP ${xhr.status}`));
      }
    };
    xhr.onerror = () => reject(new Error("Network error uploading file"));
    xhr.send(file);
  });
}

export function RfqForm({ embedded = false }: { embedded?: boolean } = {}) {
  const router = useRouter();
  const pushToast = useToastStore((s) => s.push);

  const storeBasket = useRfqBasketStore((s) => s.items);
  const removeStoreBasketItem = useRfqBasketStore((s) => s.removeItem);
  const clearBasket = useRfqBasketStore((s) => s.clearBasket);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [form, setForm] = useState<DraftFields>(initialDraft);
  const [basketDraft, setBasketDraft] = useState<BasketItem[]>([]);
  const [uploads, setUploads] = useState<UploadItemState[]>([]);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  const submitted = useRef(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Hydrate autosaved draft + ?category= query param + Zustand basket
  useEffect(() => {
    if (submitted.current) return;
    let nextDraft = { ...initialDraft };
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<DraftFields>;
        nextDraft = { ...nextDraft, ...parsed, consent: false };
      }
    } catch {}

    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get("category") as CategorySlug | null;
    const validSlugs = new Set(categories.map((c) => c.slug));

    const mergedCats = new Set<CategorySlug>(
      Array.isArray(nextDraft.categories) ? nextDraft.categories : []
    );
    if (categoryParam && validSlugs.has(categoryParam)) {
      mergedCats.add(categoryParam);
    }
    for (const item of storeBasket) {
      if (validSlugs.has(item.categorySlug)) {
        mergedCats.add(item.categorySlug);
      }
    }

    setForm({ ...nextDraft, categories: Array.from(mergedCats) });
    setBasketDraft(storeBasket);
    setHydrated(true);
  }, [storeBasket]);

  // Autosave text fields (never storing File objects)
  useEffect(() => {
    if (!hydrated || submitted.current) return;
    try {
      const { consent: _omitConsent, ...safeToPersist } = form;
      void _omitConsent;
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(safeToPersist));
    } catch {}
  }, [form, hydrated]);

  const updateField = <K extends keyof DraftFields>(key: K, value: DraftFields[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const toggleCategory = (slug: CategorySlug) => {
    setForm((prev) => {
      const exists = prev.categories.includes(slug);
      const next = exists
        ? prev.categories.filter((c) => c !== slug)
        : [...prev.categories, slug];
      return { ...prev, categories: next };
    });
    setFieldErrors((prev) => {
      if (!prev.categories) return prev;
      const copy = { ...prev };
      delete copy.categories;
      return copy;
    });
  };

  const handleRemoveBasketItem = (id: string) => {
    setBasketDraft((prev) => prev.filter((item) => item.id !== id));
    removeStoreBasketItem(id);
  };

  const processSingleUpload = useCallback(async (item: UploadItemState) => {
    setUploads((prev) =>
      prev.map((u) =>
        u.localId === item.localId
          ? { ...u, status: "uploading", progress: 15, error: undefined }
          : u
      )
    );

    try {
      const res = await fetch("/api/rfq/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          files: [{ name: item.name, size: item.size, type: item.file.type }],
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || "Upload preparation rejected");
      }

      const target = json.targets?.[0] as
        | { key: string; signedUrl: string | null; mode: "supabase" | "mock" }
        | undefined;
      if (!target) {
        throw new Error("Missing upload target");
      }

      if (target.mode === "supabase" && target.signedUrl) {
        await uploadFileWithProgress(target.signedUrl, item.file, (pct) => {
          setUploads((prev) =>
            prev.map((u) => (u.localId === item.localId ? { ...u, progress: pct } : u))
          );
        });
      } else {
        setUploads((prev) =>
          prev.map((u) => (u.localId === item.localId ? { ...u, progress: 100 } : u))
        );
      }

      setUploads((prev) =>
        prev.map((u) =>
          u.localId === item.localId
            ? { ...u, status: "done", progress: 100, key: target.key }
            : u
        )
      );
    } catch (err) {
      setUploads((prev) =>
        prev.map((u) =>
          u.localId === item.localId
            ? {
                ...u,
                status: "error",
                progress: 0,
                error: err instanceof Error ? err.message : "Upload failed",
              }
            : u
        )
      );
    }
  }, []);

  const handleFilesSelected = (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setFileError(null);

    const incoming = Array.from(fileList);
    if (uploads.length + incoming.length > RFQ_MAX_FILES) {
      setFileError(`Maximum ${RFQ_MAX_FILES} files allowed per RFQ.`);
      return;
    }

    const currentTotal = uploads.reduce((sum, u) => sum + u.size, 0);
    let runningTotal = currentTotal;
    const validToQueue: UploadItemState[] = [];

    for (const file of incoming) {
      if (!isAcceptedRfqFile(file.name)) {
        setFileError(
          `"${file.name}" is not an accepted type (${RFQ_ACCEPTED_EXTENSIONS.join(", ")}).`
        );
        return;
      }
      if (file.size <= 0) {
        setFileError(`"${file.name}" is empty (0 bytes) and cannot be uploaded.`);
        return;
      }
      if (file.size > RFQ_MAX_FILE_BYTES) {
        setFileError(`"${file.name}" exceeds the 50 MB per-file limit.`);
        return;
      }
      runningTotal += file.size;
      if (runningTotal > RFQ_MAX_TOTAL_BYTES) {
        setFileError("Combined files exceed the 100 MB total RFQ limit.");
        return;
      }

      validToQueue.push({
        localId: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        file,
        name: file.name,
        size: file.size,
        status: "uploading",
        progress: 5,
      });
    }

    setUploads((prev) => [...prev, ...validToQueue]);
    for (const queued of validToQueue) {
      void processSingleUpload(queued);
    }

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const validateStep1 = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.name.trim().length < 2) errors.name = "Please enter your name";
    if (form.company.trim().length < 2) errors.company = "Please enter your company name";
    if (form.country.trim().length < 2) errors.country = "Please enter your country";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = "Please enter a valid work email";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errors: Record<string, string> = {};
    if (form.categories.length === 0) {
      errors.categories = "Select at least one component family";
    }
    if (form.description.trim().length < 10) {
      errors.description = "Please describe your component or assembly (min 10 characters)";
    }
    if (form.qty_first.trim().length < 1) {
      errors.qty_first = "First-order quantity is required";
    }
    if (form.dest_country.trim().length < 2) {
      errors.dest_country = "Destination country is required";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const stepsRef = useRef<HTMLDivElement>(null);
  const changeStep = (next: 1 | 2 | 3) => {
    setStep(next);
    requestAnimationFrame(() => {
      stepsRef.current?.focus({ preventScroll: true });
      stepsRef.current?.scrollIntoView({
        block: "start",
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
      });
    });
  };

  const goNext = () => {
    if (step === 1 && validateStep1()) {
      trackAnalyticsEvent("rfq_step_complete", { step: 1 });
      changeStep(2);
    } else if (step === 2 && validateStep2()) {
      trackAnalyticsEvent("rfq_step_complete", { step: 2 });
      changeStep(3);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (uploads.some((u) => u.status === "uploading")) {
      setSubmitError("Please wait for all drawing uploads to complete before submitting.");
      return;
    }

    if (uploads.some((u) => u.status === "error")) {
      setSubmitError("One or more file uploads failed. Retry or remove failed files before submitting.");
      return;
    }

    const payload = {
      ...form,
      basket: basketDraft,
      files: uploads
        .filter((u) => u.status === "done" && u.key)
        .map((u) => ({ key: u.key!, name: u.name, size: u.size })),
      turnstileToken,
    };

    const clientCheck = rfqSubmissionSchema.safeParse(payload);
    if (!clientCheck.success) {
      const nextErrors: Record<string, string> = {};
      for (const issue of clientCheck.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!nextErrors[key]) nextErrors[key] = issue.message;
      }
      setFieldErrors(nextErrors);
      setSubmitError(clientCheck.error.issues[0]?.message || "Please review required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/rfq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clientCheck.data),
      });
      const json = await res.json();

      if (!res.ok) {
        setSubmitError(json.error || "Unable to submit RFQ right now. Your form data was kept.");
        setIsSubmitting(false);
        return;
      }

      // Clearing the basket triggers its subscribers before navigation completes.
      submitted.current = true;
      try {
        window.localStorage.removeItem(DRAFT_STORAGE_KEY);
      } catch {}
      trackAnalyticsEvent("rfq_submit", {
        categoriesCount: clientCheck.data.categories.length,
        filesCount: clientCheck.data.files.length,
      });
      clearBasket();
      pushToast({
        title: "RFQ submitted",
        description: `Reference ${json.reference}`,
        tone: "success",
      });
      router.push(`/submit-rfq/success?ref=${encodeURIComponent(json.reference)}`);
    } catch {
      setSubmitError("Network error while submitting your RFQ. Your form inputs remain intact.");
      setIsSubmitting(false);
    }
  };

  const inputBase =
    "w-full min-h-12 rounded-[4px] border bg-white px-3.5 py-2.5 text-base text-paper-ink placeholder:text-paper-steel transition-colors";

  return (
    <div data-step={step} className={embedded ? "embedded-rfq" : "grid grid-cols-1 gap-8 lg:grid-cols-12"}>
      {/* Main Form Column (Stacked Folio Book) */}
      <div className="lg:col-span-8">
        <div className="rfq-folio-book" data-step={step}>
          <Card variant="paper" className="rfq-folio-top bg-white p-4 sm:p-8 lg:p-10">
          {/* 3-Step Progress Bar */}
          <div ref={stepsRef} tabIndex={-1} role="group" aria-label="RFQ submission steps" className="mb-8 scroll-mt-24">
            <div className="grid grid-cols-3 gap-2">
              {[
                { num: 1, label: "1. About you" },
                { num: 2, label: "2. Requirement" },
                { num: 3, label: "3. Files & review" },
              ].map((s) => {
                const isActive = step === s.num;
                const isDone = step > s.num;
                return (
                  <button
                    key={s.num}
                    type="button"
                    onClick={() => {
                      if (s.num < step) changeStep(s.num as 1 | 2 | 3);
                    }}
                    disabled={s.num > step}
                    className={cn(
                      "min-h-11 border-b-2 pb-2 text-left text-sm leading-snug transition-colors",
                      isActive
                        ? "border-accent text-paper-ink font-semibold"
                        : isDone
                          ? "border-accent text-accent-paper cursor-pointer"
                          : "border-line-paper text-paper-steel cursor-not-allowed"
                    )}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-6">
            {form.categories.length > 0 ? (
              <div
                id="rfq-selected-families"
                className="flex flex-wrap items-center gap-2 rounded-[4px] border border-line-paper bg-white px-3.5 py-2.5"
              >
                <span className="text-sm font-medium text-paper-steel">
                  Selected Families:
                </span>
                {form.categories.map((slug) => {
                  const matched = categories.find((c) => c.slug === slug);
                  if (!matched) return null;
                  return (
                    <span
                      key={slug}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-accent/60 bg-accent/15 px-2.5 py-1 text-sm text-paper-ink"
                    >
                      <span>{matched.title}</span>
                      <button
                        type="button"
                        onClick={() => toggleCategory(slug)}
                        aria-label={`Remove ${matched.title}`}
                        className="text-accent-paper hover:text-accent-paper cursor-pointer"
                      >
                        <X aria-hidden="true" className="h-3.5 w-3.5" />
                      </button>
                    </span>
                  );
                })}
              </div>
            ) : null}

            {submitError ? (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-[4px] border border-red-400/60 bg-red-100/40 px-4 py-3 text-sm text-red-800"
              >
                <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0 mt-0.5 text-red-700" />
                <span>{submitError}</span>
              </div>
            ) : null}

            {/* STEP 1: ABOUT YOU */}
            {step === 1 ? (
              <div key="rfq-page-1" className="rfq-folio-step space-y-5">
                <div>
                  <h2 className="font-display text-2xl font-bold text-paper-ink">About you</h2>
                  <p className="mt-1 text-sm text-paper-steel">
                    Progress is automatically saved in this browser so you do not lose edits.
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-name" className="mb-2 block text-sm font-medium text-paper-ink">
                      Full Name *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      autoComplete="name"
                      value={form.name}
                      onChange={(e) => updateField("name", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.name)}
                      className={cn(inputBase, fieldErrors.name ? "border-red-400" : "border-line-paper")}
                      placeholder="e.g. Sarah Mitchell"
                    />
                    {fieldErrors.name ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {fieldErrors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="rfq-company" className="mb-2 block text-sm font-medium text-paper-ink">
                      Company *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={(e) => updateField("company", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.company)}
                      className={cn(inputBase, fieldErrors.company ? "border-red-400" : "border-line-paper")}
                      placeholder="Company or operation name"
                    />
                    {fieldErrors.company ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {fieldErrors.company}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="rfq-role" className="mb-2 block text-sm font-medium text-paper-ink">
                      Role / Title
                    </label>
                    <input
                      id="rfq-role"
                      type="text"
                      value={form.role}
                      onChange={(e) => updateField("role", e.target.value)}
                      className={cn(inputBase, "border-line-paper")}
                      placeholder="e.g. Procurement Manager / Plant Engineer"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-country" className="mb-2 block text-sm font-medium text-paper-ink">
                      Your Country *
                    </label>
                    <input
                      id="rfq-country"
                      type="text"
                      autoComplete="country-name"
                      value={form.country}
                      onChange={(e) => updateField("country", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.country)}
                      className={cn(inputBase, fieldErrors.country ? "border-red-400" : "border-line-paper")}
                      placeholder="e.g. Australia, USA, Canada, UAE"
                    />
                    {fieldErrors.country ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {fieldErrors.country}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="rfq-email" className="mb-2 block text-sm font-medium text-paper-ink">
                      Work Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      autoComplete="email"
                      value={form.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={cn(inputBase, fieldErrors.email ? "border-red-400" : "border-line-paper")}
                      placeholder="name@company.com"
                    />
                    {fieldErrors.email ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {fieldErrors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="rfq-phone" className="mb-2 block text-sm font-medium text-paper-ink">
                      Phone / WhatsApp
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className={cn(inputBase, "border-line-paper")}
                      placeholder="Optional direct number"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-3">
                  <Button type="button" variant="primary" size="lg" onClick={goNext}>
                    Continue to Requirement
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : null}

            {/* STEP 2: REQUIREMENT */}
            {step === 2 ? (
              <div key="rfq-page-2" className="rfq-folio-step space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-paper-ink">
                    Component Requirement
                  </h2>
                  <p className="mt-1 text-sm text-paper-steel">
                    Select relevant manufacturing families and describe quantities, metallurgy, and
                    delivery destination.
                  </p>
                </div>

                {/* Basket pre-filled editable list */}
                {basketDraft.length > 0 ? (
                  <div className="rounded-[4px] border border-accent/40 bg-white p-4 space-y-2.5">
                    <p className="text-sm font-medium text-accent-paper">
                      Items from RFQ Basket ({basketDraft.length})
                    </p>
                    <ul className="flex flex-wrap gap-2">
                      {basketDraft.map((item) => (
                        <li
                          key={item.id}
                          className="inline-flex items-center gap-2 rounded-[2px] border border-line-paper bg-paper px-3 py-1.5 text-xs text-paper-ink"
                        >
                          <span>{item.label}</span>
                          <button
                            type="button"
                            onClick={() => handleRemoveBasketItem(item.id)}
                            aria-label={`Remove ${item.label} from basket`}
                            className="text-paper-steel hover:text-accent-paper cursor-pointer"
                          >
                            <X aria-hidden="true" className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}

                {/* Categories multi-select (8 options) */}
                <div>
                  <span className="mb-2 block text-sm font-medium text-paper-ink">
                    Component families * (select all that apply)
                  </span>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {categories.map((cat) => {
                      const checked = form.categories.includes(cat.slug);
                      return (
                        <label
                          key={cat.slug}
                          className={cn(
                            "flex items-center gap-3 rounded-[4px] border px-3.5 py-2.5 text-sm cursor-pointer transition-colors",
                            checked
                              ? "border-accent bg-accent/12 text-paper-ink"
                              : "border-line-paper bg-white text-paper-steel hover:border-accent/50"
                          )}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleCategory(cat.slug)}
                            className="h-4 w-4 accent-accent-paper"
                          />
                          <span className="shrink-0 font-mono text-xs text-accent-paper">{cat.code}</span>
                          <span className="min-w-0 leading-snug">{cat.title}</span>
                        </label>
                      );
                    })}
                  </div>
                  {fieldErrors.categories ? (
                    <p role="alert" className="mt-1.5 text-xs text-red-700">
                      {fieldErrors.categories}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="rfq-desc" className="mb-2 block text-sm font-medium text-paper-ink">
                    Part / Assembly Description *
                  </label>
                  <textarea
                    id="rfq-desc"
                    rows={4}
                    value={form.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    aria-invalid={Boolean(fieldErrors.description)}
                    className={cn(
                      inputBase,
                      "min-h-28",
                      fieldErrors.description ? "border-red-400" : "border-line-paper"
                    )}
                    placeholder="Part name, rough dimensions/weight, mating tolerances, or whether sample/pattern exists..."
                  />
                  {fieldErrors.description ? (
                    <p role="alert" className="mt-1 text-xs text-red-700">
                      {fieldErrors.description}
                    </p>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="rfq-material" className="mb-2 block text-sm font-medium text-paper-ink">
                      Material Grade
                    </label>
                    <input
                      id="rfq-material"
                      type="text"
                      value={form.material}
                      onChange={(e) => updateField("material", e.target.value)}
                      className={cn(inputBase, "border-line-paper")}
                      placeholder="e.g. ASTM A536 65-45-12, 42CrMo4, SS316L"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-standards" className="mb-2 block text-sm font-medium text-paper-ink">
                      Standards / Testing Required
                    </label>
                    <input
                      id="rfq-standards"
                      type="text"
                      value={form.standards}
                      onChange={(e) => updateField("standards", e.target.value)}
                      className={cn(inputBase, "border-line-paper")}
                      placeholder="e.g. EN 10204 3.1, UT NDT, CMM FAI"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-qty-first" className="mb-2 block text-sm font-medium text-paper-ink">
                      First-Order Quantity *
                    </label>
                    <input
                      id="rfq-qty-first"
                      type="text"
                      value={form.qty_first}
                      onChange={(e) => updateField("qty_first", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.qty_first)}
                      className={cn(
                        inputBase,
                        fieldErrors.qty_first ? "border-red-400" : "border-line-paper"
                      )}
                      placeholder="e.g. 50 pcs / 2 sets"
                    />
                    {fieldErrors.qty_first ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {fieldErrors.qty_first}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="rfq-qty-annual" className="mb-2 block text-sm font-medium text-paper-ink">
                      Estimated Annual Quantity
                    </label>
                    <input
                      id="rfq-qty-annual"
                      type="text"
                      value={form.qty_annual}
                      onChange={(e) => updateField("qty_annual", e.target.value)}
                      className={cn(inputBase, "border-line-paper")}
                      placeholder="e.g. 400 pcs / year"
                    />
                  </div>

                  <div>
                    <label htmlFor="rfq-dest" className="mb-2 block text-sm font-medium text-paper-ink">
                      Destination Country / Port *
                    </label>
                    <input
                      id="rfq-dest"
                      type="text"
                      value={form.dest_country}
                      onChange={(e) => updateField("dest_country", e.target.value)}
                      aria-invalid={Boolean(fieldErrors.dest_country)}
                      className={cn(
                        inputBase,
                        fieldErrors.dest_country ? "border-red-400" : "border-line-paper"
                      )}
                      placeholder="e.g. Perth, Australia (FOB or CIF)"
                    />
                    {fieldErrors.dest_country ? (
                      <p role="alert" className="mt-1 text-xs text-red-700">
                        {fieldErrors.dest_country}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="rfq-date" className="mb-2 block text-sm font-medium text-paper-ink">
                      Required-By Date
                    </label>
                    <input
                      id="rfq-date"
                      type="date"
                      value={form.required_by}
                      onChange={(e) => updateField("required_by", e.target.value)}
                      className={cn(inputBase, "border-line-paper")}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3">
                  <Button type="button" variant="ghost" surface="paper" onClick={() => changeStep(1)}>
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    Back
                  </Button>
                  <Button type="button" variant="primary" size="lg" onClick={goNext}>
                    Continue to Files &amp; Confirm
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : null}

            {/* STEP 3: FILES & CONFIRM */}
            {step === 3 ? (
              <div key="rfq-page-3" className="rfq-folio-step space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-bold text-paper-ink">
                    Drawings, NDA &amp; Confirmation
                  </h2>
                  <p className="mt-1 text-sm text-paper-steel">
                    Attach drawings directly or request a mutual NDA prior to file transfer.
                  </p>
                </div>

                {/* Upload Zone + Confidentiality Notice side by side */}
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div className="md:col-span-7">
                    <label
                      htmlFor="rfq-file-input"
                      className="flex min-h-40 flex-col items-center justify-center rounded-[4px] border border-dashed border-accent/60 bg-white p-5 text-center transition-colors hover:border-accent cursor-pointer"
                    >
                      <FileUp aria-hidden="true" className="h-7 w-7 text-accent-paper" />
                      <span className="mt-2 font-display text-sm font-semibold text-paper-ink">
                        Select CAD &amp; PDF drawings
                      </span>
                      <span className="mt-1 text-sm text-paper-steel">
                        PDF, DWG, DXF, STEP, STP, IGES, IGS, ZIP, PNG, JPG · Max 50 MB each · 10
                        files / 100 MB total
                      </span>
                      <input
                        ref={fileInputRef}
                        id="rfq-file-input"
                        type="file"
                        multiple
                        accept={RFQ_ACCEPTED_EXTENSIONS.map((ext) => `.${ext}`).join(",")}
                        onChange={(e) => handleFilesSelected(e.target.files)}
                        className="sr-only"
                      />
                    </label>
                  </div>

                  <div className="md:col-span-5 rounded-[4px] border border-line-paper bg-paper-2 p-4 flex flex-col justify-center">
                    <div className="flex items-center gap-2 text-sm font-medium text-accent-paper">
                      <Lock aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span>Confidential Vault</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-paper-ink">
                      Files are stored privately and encrypted. Only the sourcing team can access
                      them. NDA available on request.
                    </p>
                  </div>
                </div>

                {fileError ? (
                  <p role="alert" className="text-xs text-red-700">
                    {fileError}
                  </p>
                ) : null}

                {/* Per-file progress list */}
                {uploads.length > 0 ? (
                  <ul className="space-y-2.5">
                    {uploads.map((u) => (
                      <li
                        key={u.localId}
                        className="rounded-[4px] border border-line-paper bg-white p-3 text-xs"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-mono text-paper-ink">{u.name}</p>
                            <p className="text-[11px] text-paper-steel">
                              {formatFileSize(u.size)} ·{" "}
                              {u.status === "done"
                                ? "Ready"
                                : u.status === "uploading"
                                  ? `Uploading ${u.progress}%`
                                  : u.error || "Upload failed"}
                            </p>
                          </div>
                          <div className="flex items-center gap-1.5">
                            {u.status === "done" ? (
                              <CheckCircle2 aria-hidden="true" className="h-4 w-4 text-emerald-700" />
                            ) : null}
                            {u.status === "error" ? (
                              <button
                                type="button"
                                onClick={() => void processSingleUpload(u)}
                                aria-label={`Retry uploading ${u.name}`}
                                className="rounded-[2px] border border-accent/60 p-1.5 text-accent-paper hover:bg-accent-2/10 cursor-pointer"
                              >
                                <RefreshCw aria-hidden="true" className="h-3.5 w-3.5" />
                              </button>
                            ) : null}
                            <button
                              type="button"
                              onClick={() =>
                                setUploads((prev) => prev.filter((item) => item.localId !== u.localId))
                              }
                              aria-label={`Remove ${u.name}`}
                              className="rounded-[2px] border border-line-paper p-1.5 text-paper-steel hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 aria-hidden="true" className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                        <div className="mt-2 h-1 w-full overflow-hidden rounded-[1px] bg-paper-2">
                          <div
                            className={cn(
                              "h-full transition-all duration-150",
                              u.status === "error"
                                ? "bg-red-400"
                                : u.status === "done"
                                  ? "bg-emerald-400"
                                  : "bg-accent-2"
                            )}
                            style={{ width: `${u.progress}%` }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : null}

                <div>
                  <label htmlFor="rfq-notes" className="mb-2 block text-sm font-medium text-paper-ink">
                    Additional Notes / Packaging / Incoterms
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    className={cn(inputBase, "min-h-24 border-line-paper")}
                    placeholder="Preferred Incoterms, export packing notes, or target price benchmark context..."
                  />
                </div>

                {/* NDA + Consent */}
                <div className="space-y-3 border-t border-line-paper pt-4">
                  <label className="flex items-start gap-3 text-sm text-paper-ink cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.nda_requested}
                      onChange={(e) => updateField("nda_requested", e.target.checked)}
                      className="mt-1 h-4 w-4 accent-accent-paper"
                    />
                    <span>Please send an NDA before I share files</span>
                  </label>

                  <div>
                    <label className="flex items-start gap-3 text-sm text-paper-ink cursor-pointer">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => updateField("consent", e.target.checked)}
                        className="mt-1 h-4 w-4 accent-accent-paper"
                      />
                      <span>
                        I consent to SourceInIndia processing my enquiry details and attached
                        specifications to prepare a sourcing feasibility and quotation response. *
                      </span>
                    </label>
                    {fieldErrors.consent ? (
                      <p role="alert" className="mt-1 pl-7 text-xs text-red-700">
                        {fieldErrors.consent}
                      </p>
                    ) : null}
                  </div>
                </div>

                <TurnstileWidget onTokenChange={setTurnstileToken} />

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <Button type="button" variant="ghost" surface="paper" onClick={() => changeStep(2)}>
                    <ArrowLeft aria-hidden="true" className="h-4 w-4" />
                    Back
                  </Button>
                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting RFQ..." : "Submit Confidential RFQ"}
                    <ArrowRight aria-hidden="true" className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : null}
          </form>
        </Card>
          {step < 3 ? (
            <>
              {step === 1 ? (
                <div className="rfq-folio-sheet rfq-sheet-next" aria-hidden="true">
                  <span>Page 02 · Requirement</span>
                  <span>Categories, tolerances &amp; quantities</span>
                </div>
              ) : null}
              <div className="rfq-folio-sheet rfq-sheet-last" aria-hidden="true">
                <span>Page 03 · Files &amp; review</span>
                <span>CAD drawings, NDA &amp; confirm</span>
              </div>
            </>
          ) : null}
        </div>
      </div>

      {/* Right Rail: Quality Meter */}
      {!embedded && <aside className="lg:col-span-4 space-y-6">
        <div className="lg:sticky lg:top-24 space-y-6">
          <RfqQualityMeter
            hasDrawingOrNda={uploads.some((u) => u.status === "done") || form.nda_requested}
            hasQuantity={form.qty_first.trim().length > 0}
            hasMaterial={form.material.trim().length > 0}
            hasDestination={form.dest_country.trim().length > 0}
            hasDeadline={form.required_by.trim().length > 0}
          />
        </div>
      </aside>}
    </div>
  );
}

