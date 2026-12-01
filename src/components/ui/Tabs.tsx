"use client";

import { useId, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabDefinition {
  id: string;
  label: string;
  code?: string;
  content: ReactNode;
}

export interface TabsProps {
  tabs: TabDefinition[];
  defaultTabId?: string;
  ariaLabel: string;
  variant?: "dark" | "paper";
  className?: string;
}

/**
 * Keyboard-accessible ARIA tabs (ArrowLeft / ArrowRight / Home / End).
 */
export function Tabs({
  tabs,
  defaultTabId,
  ariaLabel,
  variant = "dark",
  className,
}: TabsProps) {
  const [activeId, setActiveId] = useState<string>(defaultTabId ?? tabs[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const baseId = useId();
  const isPaper = variant === "paper";

  const activeTab = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!activeTab) return null;

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLButtonElement>) => {
    let nextIndex = index;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = tabs.length - 1;
    else return;

    e.preventDefault();
    const nextTab = tabs[nextIndex];
    if (nextTab) {
      setActiveId(nextTab.id);
      tabRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <div className={cn("w-full", isPaper && "surface-paper", className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          "flex flex-wrap gap-1 border-b pb-2",
          isPaper ? "border-line-paper" : "border-line-strong"
        )}
      >
        {tabs.map((tab, idx) => {
          const isSelected = tab.id === activeTab.id;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              id={`${baseId}-tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`${baseId}-panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(idx, e)}
              className={cn(
                "inline-flex min-h-10 items-center gap-2 rounded-[2px] border px-3.5 py-2 font-mono text-xs uppercase tracking-[0.08em] transition-colors cursor-pointer",
                isSelected
                  ? isPaper
                    ? "border-paper-ink bg-paper-ink text-paper"
                    : "border-accent bg-accent text-ink font-semibold"
                  : isPaper
                    ? "border-line-paper bg-paper-2/60 text-paper-steel hover:text-paper-ink"
                    : "border-line bg-ink-2 text-steel hover:text-text hover:border-line-strong"
              )}
            >
              {tab.code ? <span className="opacity-75">{tab.code}</span> : null}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {tabs.map((tab) => {
        const isSelected = tab.id === activeTab.id;
        return (
          <div
            key={tab.id}
            id={`${baseId}-panel-${tab.id}`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${tab.id}`}
            hidden={!isSelected}
            className="pt-5"
          >
            {tab.content}
          </div>
        );
      })}
    </div>
  );
}

