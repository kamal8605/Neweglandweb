"use client";

import Image from "next/image";
import { useState } from "react";
import { imageVariant, type ImageVariants } from "@/lib/imageVariants";
import { NoImage } from "@/components/shared/NoImage";

interface ProductImageProps {
  src: string;
  variants?: ImageVariants | null;
  alt: string;
  /** Rendered width of the image, as for next/image (e.g. "40px"). */
  sizes: string;
  /** Smallest API variant to use (longest side in px). */
  minPx?: number;
  className?: string;
}

/** A thumbnail rendered at a fixed small width ("40px"): too small for the text of the full picture. */
function isThumbnail(sizes: string): boolean {
  const px = /^(\d+)px$/.exec(sizes.trim());
  return px !== null && Number(px[1]) <= 96;
}

/**
 * Product photo that fills its (relative) parent. A photo that fails to load (a broken ERP link) shows the store's
 * "no image" picture (client report #19) instead of a broken-image icon.
 */
export function ProductImage({ src, variants, alt, sizes, minPx = 256, className = "" }: ProductImageProps) {
  // Remembers which src failed, so a new src (another product) is tried again.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  if (failedSrc === src) return <NoImage compact={isThumbnail(sizes)} />;
  return <Image src={imageVariant(src, variants, minPx) ?? src} alt={alt} fill sizes={sizes} onError={() => setFailedSrc(src)} className={className} />;
}
