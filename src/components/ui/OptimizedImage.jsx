import { getImageEntry } from "../../lib/image";

/**
 * Renders an optimised WebP variant (with srcset) for known assets and
 * gracefully falls back to the original file for anything unknown.
 * A dominant-colour + blur placeholder fills the frame while loading.
 */
export default function OptimizedImage({
  src,
  alt = "",
  className = "",
  sizes = "100vw",
  loading = "lazy",
  fetchPriority,
  width,
  height,
  style,
  ...rest
}) {
  const entry = getImageEntry(src);

  if (!entry) {
    return (
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        draggable={false}
        className={className}
        style={style}
        {...rest}
      />
    );
  }

  const srcSet = entry.widths
    .map((w) => `${entry.base}-${w}.webp ${w}w`)
    .join(", ");

  const fallbackWidth = entry.widths.includes(960)
    ? 960
    : entry.widths[Math.min(1, entry.widths.length - 1)];

  return (
    <img
      src={`${entry.base}-${fallbackWidth}.webp`}
      srcSet={srcSet}
      sizes={sizes}
      alt={alt}
      width={width ?? entry.w}
      height={height ?? entry.h}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      draggable={false}
      className={className}
      style={{
        backgroundColor: entry.color,
        backgroundImage: `url(${entry.blur})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        ...style,
      }}
      {...rest}
    />
  );
}
