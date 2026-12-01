"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import type { NavLinkItem } from "@/content/site-config";

export type MegaMenuKey = NonNullable<NavLinkItem["hasMegaMenu"]>;

interface MegaMenuProps {
  activeMenu: MegaMenuKey;
  onClose: () => void;
}

export function MegaMenu({ activeMenu, onClose }: MegaMenuProps) {
  if (activeMenu === "what-we-source") {
    return (
      <div className="mx-auto max-w-[1320px] px-6 py-7">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-2">
            Sourcing Directory · 08 Component Families
          </span>
          <Link
            href="/what-we-source"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
          >
            All Categories <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/what-we-source/${cat.slug}`}
              onClick={onClose}
              className="group rounded-[4px] border border-line bg-ink-2/60 p-3.5 transition-colors hover:border-accent-2/60 hover:bg-ink-3/80"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-accent-2">{cat.code}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 text-steel transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
                />
              </div>
              <p className="mt-1.5 font-display text-sm font-semibold text-text group-hover:text-accent">
                {cat.title}
              </p>
              <p className="mt-1 line-clamp-2 text-xs text-steel">{cat.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  if (activeMenu === "services") {
    return (
      <div className="mx-auto max-w-[1320px] px-6 py-7">
        <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
          <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-2">
            Sourcing &amp; Quality Services · 04 Disciplines
          </span>
          <Link
            href="/services"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
          >
            Services Overview <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((svc) => (
            <Link
              key={svc.slug}
              href={`/services/${svc.slug}`}
              onClick={onClose}
              className="group rounded-[4px] border border-line bg-ink-2/60 p-4 transition-colors hover:border-accent-2/60 hover:bg-ink-3/80"
            >
              <span className="font-mono text-[11px] text-accent-2">{svc.code}</span>
              <p className="mt-1.5 font-display text-base font-semibold text-text group-hover:text-accent">
                {svc.title}
              </p>
              <p className="mt-1.5 text-xs text-steel">{svc.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1320px] px-6 py-7">
      <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
        <span className="font-mono text-xs uppercase tracking-[0.12em] text-accent-2">
          Heavy Industries Served · 06 Sectors
        </span>
        <Link
          href="/industries"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
        >
          Industries Overview <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {industries.map((ind) => (
          <Link
            key={ind.slug}
            href={`/industries/${ind.slug}`}
            onClick={onClose}
            className="group rounded-[4px] border border-line bg-ink-2/60 p-3.5 transition-colors hover:border-accent-2/60 hover:bg-ink-3/80"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-accent-2">{ind.code}</span>
              <ArrowRight
                aria-hidden="true"
                className="h-3.5 w-3.5 text-steel group-hover:text-accent"
              />
            </div>
            <p className="mt-1.5 font-display text-sm font-semibold text-text group-hover:text-accent">
              {ind.title}
            </p>
            <p className="mt-1 text-xs text-steel">{ind.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

