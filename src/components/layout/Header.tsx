"use client";

import Image from "next/image";
import Link from "next/link";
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

export function Header() {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const count = useBasketCount();

  function openDirectory() {
    dialog.current?.showModal();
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
      <nav className="control-dock" aria-label="Site controls">
        <button
          type="button"
          className="index-toggle"
          aria-haspopup="dialog"
          aria-expanded={open}
          aria-controls="directory"
          onClick={openDirectory}
        >
          <span className="index-symbol" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          Site index
        </button>
        <Link href="/submit-rfq" className="dock-rfq">
          Submit RFQ
          {count > 0 && <span aria-label={`${count} items in your RFQ basket`}>{count}</span>}
        </Link>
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
            <Image src="/images/operations/plant.webp" alt="" fill sizes="360px" />
            <span className="directory-wordmark">Source In India</span>
          </div>
          <div className="directory-content">
            <header>
              <h2 id="directory-title">Site index</h2>
              <button type="button" className="close-index" onClick={() => dialog.current?.close()}>
                Close
              </button>
            </header>
            <nav aria-label="Page directory">
              {directory.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  aria-current={
                    pathname === href
                      ? "page"
                      : pathname.startsWith(href + "/")
                        ? "location"
                        : undefined
                  }
                  onNavigate={() => dialog.current?.close()}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <Link
              className="directory-rfq"
              href="/submit-rfq"
              onNavigate={() => dialog.current?.close()}
            >
              Submit RFQ
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}
