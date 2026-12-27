import manifest from "@/generated/images.json";

type ImageMeta = { width: number; height: number; widths: number[] };
const images = manifest as Record<string, ImageMeta>;

type PictureProps = {
  /** Image manifest key, e.g. "hero-band" (see src/generated/images.json). */
  name: string;
  alt: string;
  /** Responsive `sizes` attribute — how wide the image is rendered at each breakpoint. */
  sizes: string;
  /** Classes for the <picture> wrapper (use for positioning / sizing). */
  className?: string;
  /** Classes for the <img> itself. Defaults to filling the wrapper with object-cover. */
  imgClassName?: string;
  priority?: boolean;
};

/**
 * Pre-generated responsive AVIF / WebP / JPEG image.
 * All derivatives live in /public/images/{name}-{width}.{ext} and are produced by
 * scripts/process_ai_images.py.
 */
export function Picture({
  name,
  alt,
  sizes,
  className = "",
  imgClassName = "h-full w-full object-cover",
  priority = false,
}: PictureProps) {
  const meta = images[name];
  if (!meta) return null;
  const { widths, width, height } = meta;
  const srcSet = (ext: string) =>
    widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(", ");
  const fallbackWidth = widths[Math.min(2, widths.length - 1)];

  return (
    <picture className={`block ${className}`}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={`/images/${name}-${fallbackWidth}.jpg`}
        srcSet={srcSet("jpg")}
        sizes={sizes}
        width={width}
        height={height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        className={imgClassName}
      />
    </picture>
  );
}
