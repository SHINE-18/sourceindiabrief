"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/content/categories";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";
import type { NavLinkItem } from "@/content/site-config";

export type MegaMenuKey = NonNullable<NavLinkItem["hasMegaMenu"]>;

interface MegaMenuProps {
  activeMenu: MegaMenuKey;
  onClose: () => void;
}

export function MegaMenu({ activeMenu, onClose }: MegaMenuProps) {
  const directory = {
    "what-we-source": {
      title: "What we source",
      href: "/what-we-source",
      link: "All categories",
      items: categories,
    },
    services: {
      title: "Services",
      href: "/services",
      link: "Services overview",
      items: services,
    },
    industries: {
      title: "Industries",
      href: "/industries",
      link: "Industries overview",
      items: industries,
    },
  }[activeMenu];

  return (
    <div className="site-width menu-directory">
      <div className="menu-intro">
        <h2 id="directory-title">{directory.title}</h2>
        <Link className="menu-overview" href={directory.href} onClick={onClose}>
          {directory.link} <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
      <ul className="menu-entries" data-directory={activeMenu} aria-labelledby="directory-title">
        {directory.items.map((item) => (
          <li key={item.slug}>
            <Link className="menu-entry" href={`${directory.href}/${item.slug}`} onClick={onClose}>
              {"images" in item && (
                <Image
                  className="menu-thumb"
                  src={item.images.hero.src}
                  width={64}
                  height={64}
                  alt=""
                  data-protected-image={IMAGE_PROTECTION_ENABLED || undefined}
                />
              )}
              <span>{item.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
