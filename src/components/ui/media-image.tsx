import Image, { type ImageProps } from "next/image";

/**
 * next/image wrapper that bypasses the optimizer for SVG sources
 * (the optimizer rejects them); rasters keep full AVIF/WebP optimization.
 * All content imagery flows through here so the rule lives in one place.
 */
export function MediaImage({ unoptimized, alt, ...props }: ImageProps) {
  const isSvg = typeof props.src === "string" && props.src.endsWith(".svg");
  return <Image {...props} alt={alt} unoptimized={unoptimized ?? isSvg} />;
}
