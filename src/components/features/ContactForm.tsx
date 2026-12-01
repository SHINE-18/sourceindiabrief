"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "@/components/ui/Button";
import { useToastStore } from "@/components/ui/Toast";
import { cn } from "@/lib/cn";

z.config({ jitless: true });

const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name is required"),
  company: z.string().trim().min(2, "Company name is required"),
  country: z.string().trim().min(2, "Country is required"),
  email: z.string().trim().email("Enter a valid email address"),
  message: z.string().trim().min(10, "Please provide at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const pushToast = useToastStore((s) => s.push);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      company: "",
      country: "",
      email: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Failed to submit enquiry.");
        return;
      }

      setSubmitted(true);
      reset();
      pushToast({
        title: "Enquiry sent",
        description: "Our sourcing desk has received your message.",
        tone: "success",
      });
    } catch {
      setServerError("Network error while sending message. Please try again.");
    }
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-[4px] border border-emerald-400/50 bg-ink-2 p-7 space-y-4"
      >
        <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs uppercase tracking-[0.1em]">
          <CheckCircle2 aria-hidden="true" className="h-4 w-4" />
          <span>Message Logged</span>
        </div>
        <h2 className="font-display text-2xl font-bold text-text">
          Thank you—your enquiry has been received
        </h2>
        <p className="text-sm text-steel">
          If you also have drawings ready for quoting, you can attach STEP, DWG, or PDF files
          directly through our confidential RFQ Desk.
        </p>
        <Button variant="secondary" size="sm" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  const inputBase =
    "w-full min-h-11 rounded-[4px] border bg-ink px-3.5 py-2.5 text-sm text-text placeholder:text-steel/60 transition-colors";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
      {serverError ? (
        <div
          role="alert"
          className="rounded-[4px] border border-red-400/60 bg-red-950/30 px-4 py-3 text-sm text-red-200"
        >
          {serverError}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="block font-mono text-xs uppercase text-steel mb-1.5">
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
            className={cn(inputBase, errors.name ? "border-red-400" : "border-line-strong")}
            placeholder="Your full name"
          />
          {errors.name ? (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.name.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-company" className="block font-mono text-xs uppercase text-steel mb-1.5">
            Company *
          </label>
          <input
            id="contact-company"
            type="text"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            {...register("company")}
            className={cn(inputBase, errors.company ? "border-red-400" : "border-line-strong")}
            placeholder="Company or plant name"
          />
          {errors.company ? (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.company.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-country" className="block font-mono text-xs uppercase text-steel mb-1.5">
            Country *
          </label>
          <input
            id="contact-country"
            type="text"
            autoComplete="country-name"
            aria-invalid={Boolean(errors.country)}
            {...register("country")}
            className={cn(inputBase, errors.country ? "border-red-400" : "border-line-strong")}
            placeholder="e.g. Australia, USA, Germany"
          />
          {errors.country ? (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.country.message}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-email" className="block font-mono text-xs uppercase text-steel mb-1.5">
            Work Email *
          </label>
          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            {...register("email")}
            className={cn(inputBase, errors.email ? "border-red-400" : "border-line-strong")}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p role="alert" className="mt-1 text-xs text-red-400">
              {errors.email.message}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="block font-mono text-xs uppercase text-steel mb-1.5">
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          {...register("message")}
          className={cn(inputBase, "min-h-32", errors.message ? "border-red-400" : "border-line-strong")}
          placeholder="Tell us about your component requirements, NDA request, or supplier audit question..."
        />
        {errors.message ? (
          <p role="alert" className="mt-1 text-xs text-red-400">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" variant="primary" size="lg" disabled={isSubmitting}>
        <Send aria-hidden="true" className="h-4 w-4" />
        <span>{isSubmitting ? "Sending..." : "Send Message"}</span>
      </Button>
    </form>
  );
}

