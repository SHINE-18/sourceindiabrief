import { hasPublicAsset } from "@/lib/media";
import { SmartImageView, type SmartImageViewProps } from "./SmartImageView";

export type SmartImageProps = Omit<SmartImageViewProps, "hasAsset">;

/**
 * Server Component wrapper around SmartImageView.
 * Checks whether `src` exists inside `/public` at build/request time so missing
 * photographs cleanly render the Blueprint SVG placeholder with zero 404 requests.
 */
export function SmartImage({ src, ...props }: SmartImageProps) {
  const hasAsset = hasPublicAsset(src);
  return <SmartImageView src={src} hasAsset={hasAsset} {...props} />;
}

