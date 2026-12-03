"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { primaryNavItems } from "@/content/site-config";
import { useBasketCount } from "@/lib/rfq/basket-store";

const directory = [
  { href: "/", label: "Overview" },
  ...primaryNavItems.filter((item) => !item.isCta),
  { href: "/shop-floor", label: "Shop floor" },
  { href: "/machine-explorer", label: "Machine explorer" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const plant = "/images/operations/plant.webp";
const previews: Record<string, string> = {
  "/what-we-source": "/images/categories/castings-forgings/preview.webp",
  "/shop-floor": "/images/operations/welding.webp",
  "/how-we-work": "/images/operations/machining.webp",
  "/services": "/images/operations/machining.webp",
  "/machine-explorer": "/images/categories/power-transmission/preview.webp",
};
const photographs = [...new Set([plant, ...Object.values(previews)])];

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [preview, setPreview] = useState(plant);
  const count = useBasketCount();

  function openDirectory() {
    setPreview(previews["/" + pathname.split("/")[1]] ?? plant);
    dialog.current?.showModal();
    if (dialog.current) dialog.current.scrollTop = 0;
    setOpen(true);
  }

  return (
    <>
      {pathname !== "/" && (
        <header className="inner-mast">
          <div className="site-width">
            <Logo />
          </div>
        </header>
      )}
      <nav
        className={`control-dock${pathname === "/" ? " home-menu" : ""}`}
        aria-label="Site controls"
      >
        <button
          type="button"
          className="index-toggle"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="directory"
          onClick={openDirectory}
        >
          <Menu size={20} strokeWidth={1.6} aria-hidden="true" />
          Menu
        </button>
        {pathname !== "/" && (
          <Link href="/submit-rfq" className="dock-rfq">
            Submit RFQ
            {count > 0 && <span aria-label={`${count} items in your RFQ basket`}>{count}</span>}
          </Link>
        )}
      </nav>
      <noscript>
        <nav className="site-width static-directory" aria-label="Page directory">
          {directory.map((item) => (
            <a href={item.href} key={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </noscript>
      <dialog
        ref={dialog}
        id="directory"
        className="site-directory"
        aria-labelledby="directory-title"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="directory-layout">
          <div className="directory-photo" aria-hidden="true">
            {open &&
              photographs.map((src) => (
                <Image
                  key={src}
                  src={src}
                  data-visible={src === preview}
                  alt=""
                  fill
                  sizes="360px"
                />
              ))}
            <span className="directory-wordmark">Source In India</span>
          </div>
          <div className="directory-content">
            <header>
              <h2 id="directory-title">Menu</h2>
              <button
                type="button"
                className="close-index"
                aria-label="Close menu"
                onClick={() => dialog.current?.close()}
              >
                <X size={22} aria-hidden="true" />
              </button>
            </header>
            <nav aria-label="Page directory">
              {directory.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onPointerMove={(event) => {
                    if (event.pointerType === "mouse") setPreview(previews[href] ?? plant);
                  }}
                  onFocus={() => setPreview(previews[href] ?? plant)}
                  aria-current={
                    pathname === href
                      ? "page"
                      : pathname.startsWith(href + "/")
                        ? "location"
                        : undefined
                  }
                  onNavigate={() => dialog.current?.close()}
                >
                  <span className="menu-reel">
                    <span>{label}</span>
                    <span aria-hidden="true">{label}</span>
                  </span>
                  <span className="directory-arrow" aria-hidden="true">
                    <span>
                      <ArrowUpRight size={20} />
                      <ArrowUpRight size={20} />
                    </span>
                  </span>
                </Link>
              ))}
            </nav>
            <Link
              className="directory-rfq"
              href="/submit-rfq"
              onNavigate={() => dialog.current?.close()}
            >
              <span className="menu-reel">
                <span>Request a quote</span>
                <span aria-hidden="true">Request a quote</span>
              </span>
              {count > 0 && (
                <span aria-label={`${count} items in your RFQ basket`}> ({count})</span>
              )}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
