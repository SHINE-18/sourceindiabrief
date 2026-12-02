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
          "site-header surface-paper sticky top-0 z-40 w-full border-b transition-colors duration-200",
          scrolled && "shadow-sm"
        )}
      >
        <div
          className={cn(
            "site-width flex items-center justify-between gap-4 max-[375px]:gap-2 transition-[height] duration-300",
            scrolled ? "h-16" : "h-[72px]"
          )}
        >
          <Logo variant="paper" />

          {/* Desktop Navigation — exact Section 5 order */}
          <nav aria-label="Primary navigation" className="hidden min-[1200px]:flex items-center gap-1 whitespace-nowrap">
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
                      aria-current={isActive ? "page" : undefined}
                      aria-haspopup="true"
                      onClick={() => setActiveMega(isOpen ? null : menuKey)}
                      className={cn(
                        "inline-flex min-h-10 items-center gap-1 rounded-[4px] px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                        isActive || isOpen
                          ? "text-accent-paper bg-paper"
                          : "text-paper-steel hover:text-paper-ink hover:bg-paper/60"
                      )}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        aria-hidden="true"
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-150",
                          isOpen && "rotate-180 text-accent-paper"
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
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-[4px] px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-accent-paper bg-paper"
                      : "text-paper-steel hover:text-paper-ink hover:bg-paper/60"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right: Basket count badge + Submit RFQ CTA */}
          <div className="hidden min-[1200px]:flex items-center gap-2.5">
            <Link
              href="/submit-rfq"
              aria-label={`RFQ basket with ${basketCount} ${basketCount === 1 ? "item" : "items"}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-[4px] border border-line-paper bg-paper px-3 py-1.5 font-mono text-xs text-paper-steel transition-colors hover:border-accent hover:text-paper-ink"
            >
              <ClipboardList aria-hidden="true" className="h-3.5 w-3.5 text-accent-paper" />
              <span
                className={cn(
                  "inline-flex min-w-5 items-center justify-center rounded-[2px] px-1.5 py-0.5 text-[11px] font-semibold",
                  basketCount > 0 ? "bg-accent text-ink" : "bg-paper-2 text-paper-steel"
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
          <div className="flex items-center gap-2 min-[1200px]:hidden">
            <Link
              href="/submit-rfq"
              aria-label={`RFQ basket with ${basketCount} items`}
              className="inline-flex h-11 items-center gap-1.5 rounded-[4px] border border-line-paper bg-paper px-2.5 font-mono text-xs text-paper-ink"
            >
              <ClipboardList aria-hidden="true" className="h-4 w-4 text-accent-paper" />
              <span>{basketCount}</span>
            </Link>
            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-[4px] border border-line-paper bg-paper text-paper-ink hover:border-accent cursor-pointer"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu Panel */}
        {activeMega ? (
          <div className="nav-panel absolute inset-x-0 top-full hidden min-[1200px]:block border-t border-line-paper">
            <MegaMenu activeMenu={activeMega} onClose={() => setActiveMega(null)} />
          </div>
        ) : null}
      </header>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} basketCount={basketCount} />
    </>
  );
}
