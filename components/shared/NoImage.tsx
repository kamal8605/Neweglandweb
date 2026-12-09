/* eslint-disable @next/next/no-img-element -- a tiny static SVG; next/image would add nothing. */

interface NoImageProps {
  /** Icon only, without the "No image available" text: for thumbnails smaller than about 64px. */
  compact?: boolean;
  /** Fixed square size in px. Without it the picture fills its (relative) parent. */
  size?: number;
  className?: string;
}

/**
 * The one "no photo" picture of the store (client report #19), shown wherever a product has no image or its image
 * fails to load. Decorative: the product name is always next to it.
 */
export function NoImage({ compact = false, size, className = "" }: NoImageProps) {
  const img = (
    <img
      src={compact ? "/images/no-image-icon.svg" : "/images/no-image.svg"}
      alt=""
      aria-hidden="true"
      draggable={false}
      decoding="async"
      data-no-image=""
      className={`pointer-events-none absolute inset-0 h-full w-full select-none bg-card object-contain ${compact ? "p-[8%]" : "p-[6%]"} ${className}`}
    />
  );
  if (size === undefined) return img;
  return (
    <span className="relative block shrink-0 overflow-hidden" style={{ width: size, height: size }}>
      {img}
    </span>
  );
}
