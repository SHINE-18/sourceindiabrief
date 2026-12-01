"use client";

import { useEffect, useState } from "react";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { BasketItem, CategorySlug } from "@/content/types";

interface RfqBasketState {
  items: BasketItem[];
  addItem: (item: BasketItem) => boolean;
  removeItem: (id: string) => void;
  clearBasket: () => void;
  hasCategory: (slug: CategorySlug) => boolean;
}

const noopStorage = {
  getItem: () => null,
  setItem: () => {},
  removeItem: () => {},
};

export const useRfqBasketStore = create<RfqBasketState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (item) => {
        const exists = get().items.some((existing) => existing.id === item.id);
        if (exists) return false;
        set((state) => ({ items: [...state.items, item] }));
        return true;
      },
      removeItem: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),
      clearBasket: () => set({ items: [] }),
      hasCategory: (slug) =>
        get().items.some((item) => item.type === "category" && item.categorySlug === slug),
    }),
    {
      name: "sii-rfq-basket-v1",
      storage: createJSONStorage(() =>
        typeof window !== "undefined" ? window.localStorage : noopStorage
      ),
      partialize: (state) => ({ items: state.items }),
    }
  )
);

/**
 * Prevents SSR/client hydration mismatches when reading persisted localStorage basket count.
 */
export function useBasketCount(): number {
  const count = useRfqBasketStore((state) => state.items.length);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return mounted ? count : 0;
}

