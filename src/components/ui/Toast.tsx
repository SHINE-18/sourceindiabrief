"use client";

import { CheckCircle2, Info, X, AlertTriangle } from "lucide-react";
import { create } from "zustand";
import { cn } from "@/lib/cn";

export type ToastTone = "success" | "info" | "error";

export interface ToastMessage {
  id: string;
  title: string;
  description?: string;
  tone?: ToastTone;
}

interface ToastState {
  toasts: ToastMessage[];
  push: (toast: Omit<ToastMessage, "id">) => void;
  dismiss: (id: string) => void;
}

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    set((state) => ({ toasts: [...state.toasts.slice(-2), { ...toast, id }] }));
    if (typeof window !== "undefined") {
      window.setTimeout(() => {
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
      }, 4000);
    }
  },
  dismiss: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

export function ToastViewport() {
  const { toasts, dismiss } = useToastStore();

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="pointer-events-none fixed right-4 bottom-20 md:bottom-6 z-50 flex w-full max-w-sm flex-col gap-2"
    >
      {toasts.map((toast) => {
        const tone = toast.tone ?? "info";
        return (
          <div
            key={toast.id}
            role="status"
            className={cn(
              "pointer-events-auto flex items-start gap-3 rounded-[4px] border bg-ink-2 p-3.5 shadow-lg",
              tone === "success" && "border-emerald-400/50",
              tone === "error" && "border-red-400/50",
              tone === "info" && "border-accent-2/50"
            )}
          >
            {tone === "success" ? (
              <CheckCircle2 aria-hidden="true" className="h-4 w-4 shrink-0 text-emerald-400 mt-0.5" />
            ) : tone === "error" ? (
              <AlertTriangle aria-hidden="true" className="h-4 w-4 shrink-0 text-red-400 mt-0.5" />
            ) : (
              <Info aria-hidden="true" className="h-4 w-4 shrink-0 text-accent-2 mt-0.5" />
            )}
            <div className="min-w-0 flex-1">
              <p className="font-display text-sm font-semibold text-text">{toast.title}</p>
              {toast.description ? (
                <p className="mt-0.5 text-xs text-steel">{toast.description}</p>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(toast.id)}
              aria-label="Dismiss notification"
              className="rounded-[2px] p-1 text-steel hover:text-text cursor-pointer"
            >
              <X aria-hidden="true" className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}

