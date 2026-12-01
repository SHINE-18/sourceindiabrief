import fs from "node:fs";
import path from "node:path";

/**
 * Checks whether a local public image path (e.g. "/images/categories/castings-forgings/hero.webp")
 * exists on disk in `/public`. Runs safely on the server so missing files render the
 * Blueprint SVG placeholder without issuing 404 image requests in the browser.
 */
export function hasPublicAsset(publicPath?: string | null): boolean {
  if (!publicPath || !publicPath.startsWith("/")) {
    return false;
  }

  const normalized = path.posix.normalize(publicPath).replace(/^\/+/, "");
  if (normalized.includes("..")) {
    return false;
  }

  const fullPath = path.join(process.cwd(), "public", normalized);
  try {
    return fs.existsSync(fullPath) && fs.statSync(fullPath).isFile();
  } catch {
    return false;
  }
}

/**
 * Resolves a downloadable asset under `/public/downloads/` if present on disk.
 */
export function hasPublicDownload(fileName: string): boolean {
  return hasPublicAsset(`/downloads/${fileName}`);
}

