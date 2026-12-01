"use client";

import { useEffect } from "react";
import { IMAGE_PROTECTION_ENABLED } from "@/lib/image-protection";

/**
 * Blocks right-click context menu and image drag strictly on protected image wrappers.
 * Never blocks text selection, links, form controls, keyboard navigation, or DevTools.
 */
export function ImageProtectionGuard() {
  useEffect(() => {
    if (!IMAGE_PROTECTION_ENABLED) return;

    const isProtectedImageTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest('[data-protected-image="true"]'));
    };

    const handleContextMenu = (event: MouseEvent) => {
      if (isProtectedImageTarget(event.target)) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      if (isProtectedImageTarget(event.target)) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("dragstart", handleDragStart);
    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("dragstart", handleDragStart);
    };
  }, []);

  return null;
}

