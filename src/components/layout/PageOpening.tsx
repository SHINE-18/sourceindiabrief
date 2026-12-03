import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

type PageOpeningProps = {
  label: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  parent?: { href: string; title: string };
  children?: ReactNode;
};

export function PageOpening({
  label,
  title,
  summary,
  image,
  imageAlt,
  parent,
  children,
}: PageOpeningProps) {
  return (
    <header className="page-opening">
      <div className="opening-image" data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}>
        <Image src={image} alt={imageAlt} fill sizes="100vw" loading="eager" />
      </div>
      <div className="site-width opening-content">
        {parent && (
          <nav aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true"> / </span>
            <Link href={parent.href}>{parent.title}</Link>
          </nav>
        )}
        <p className="opening-label">{label}</p>
        <h1>{title}</h1>
        <p className="opening-summary">{summary}</p>
        {children && <div className="opening-links">{children}</div>}
      </div>
    </header>
  );
}
