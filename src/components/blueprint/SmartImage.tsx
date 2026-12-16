"use client";

import { useState } from "react";
import { SmartImageView, type SmartImageViewProps } from "./SmartImageView";

export type SmartImageProps = Omit<SmartImageViewProps, "hasAsset" | "onImageError">;

export function SmartImage({ src, ...props }: SmartImageProps) {
  // Cloudflare serves public assets separately from the worker filesystem.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  return (
    <SmartImageView
      {...props}
      src={src}
      hasAsset={Boolean(src) && failedSrc !== src}
      onImageError={() => setFailedSrc(src)}
    />
  );
}

