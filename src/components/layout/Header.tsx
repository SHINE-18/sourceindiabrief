"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ClipboardList, Menu } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { primaryNavItems } from "@/content/site-config";
import { cn } from "@/lib/cn";
import { useBasketCount } from "@/lib/rfq/basket-store";
import { MegaMenu, type MegaMenuKey } from "./MegaMenu";
import { MobileNav } from "./MobileNav";

export function Header() {
  const pathname = usePathname();
  const basketCount = useBasketCount();
  const [scrolled, setScrolled] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaMenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setActiveMega(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!activeMega) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
      }
    };
    const handlePointerDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveMega(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handlePointerDown);
    };
  }, [activeMega]);

  return (
    <>
      <header
        ref={headerRef}
        onMouseLeave={() => setActiveMega(null)}
        className={cn(
          "sticky top-0 z-40 w-full border-b transition-all duration-150",
          scrolled
            ? "border-line-strong bg-ink/95 backdrop-blur-md shadow-sm"
            : "border-line bg-ink/90 backdrop-blur-sm"
        )}
      >
        <div
          className={cn(
            "mx-auto flex max-w-[1320px] items-center justify-between gap-4 px-5 sm:px-6 transition-all duration-150",
            scrolled ? "h-16" : "h-20"
          )}
        >
          <Logo size={scrolled ? "sm" : "md"} />

          {/* Desktop Navigation — exact Section 5 order */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
            {primaryNavItems.map((item) => {
              if (item.isCta) {
                return null;
              }

              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(`${item.href}/`));

              if (item.hasMegaMenu) {
                const menuKey = item.hasMegaMenu;
                const isOpen = activeMega === menuKey;

                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => setActiveMega(menuKey)}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() => setActiveMega(isOpen ? null : menuKey)}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-1 rounded-[4px] px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                        isActive || isOpen
                          ? "text-accent-2 bg-ink-2"
                          : "text-steel hover:text-text hover:bg-ink-2/60"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-150",
                          isOpen && "rotate-180 text-accent"
                        )}
                      />
                    </button>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-[4px] px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-accent-2 bg-ink-2"
                      : "text-steel hover:text-text hover:bg-ink-2/60"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Basket count badge + Submit RFQ CTA */}
          <div className="hidden lg:flex items-center gap-2.5">
            <Link
              href="/submit-rfq"
              aria-label={`RFQ basket with ${basketCount} ${basketCount === 1 ? "item" : "items"}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-line-strong bg-ink-2 px-3 py-1.5 font-mono text-xs text-steel transition-colors hover:border-accent-2 hover:text-text"
            >
              <ClipboardList aria-hidden="true" className="h-3.5 w-3.5 text-accent-2" />
              <span>RFQ</span>
              <span
                className={cn(
                  "inline-flex min-w-5 items-center justify-center rounded-[2px] px-1.5 py-0.5 text-[11px] font-semibold",
                  basketCount > 0 ? "bg-accent text-ink" : "bg-ink-3 text-steel"
                )}
              >
                {basketCount}
              </span>
            </Link>

            <ButtonLink href="/submit-rfq" variant="primary" size="md">
              Submit RFQ
            </ButtonLink>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              href="/submit-rfq"
              aria-label={`RFQ basket with ${basketCount} items`}
              className="inline-flex h-10 items-center gap-1.5 rounded-[4px] border border-line-strong bg-ink-2 px-2.5 font-mono text-xs text-text"
            >
              <ClipboardList aria-hidden="true" className="h-4 w-4 text-accent-2" />
              <span>{basketCount}</span>
            </Link>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-[4px] border border-line-strong bg-ink-2 text-text hover:border-accent-2 cursor-pointer"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        {activeMega ? (
          <div className="hidden lg:block border-t border-line-strong bg-ink/98 shadow-2xl">
            <MegaMenu activeMenu={activeMega} onClose={() => setActiveMega(null)} />
          </div>
        ) : null}
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} basketCount={basketCount} />
    </>
  );
}

