import manifest from "./imageManifest.json";

/**
 * Optimised image resolver.
 *
 * The original assets in /public are untouched. For every photograph we
 * generated small WebP variants (kept in /public/opt/img) together with a
 * dominant colour and a tiny blur placeholder, stored in imageManifest.json.
 * Anything without an entry falls back to the original file path.
 */
export const getImageEntry = (src) => (src ? manifest[src] || null : null);

/** Pick the smallest generated width that is >= the requested width. */
export function pickWidth(entry, requested = 960) {
  if (!entry) return null;
  return (
    entry.widths.find((width) => width >= requested) ||
    entry.widths[entry.widths.length - 1]
  );
}

export function imageUrl(src, requested = 960) {
  const entry = getImageEntry(src);
  if (!entry) return src;
  return `${entry.base}-${pickWidth(entry, requested)}.webp`;
}

export function imageSrcSet(src) {
  const entry = getImageEntry(src);
  if (!entry) return undefined;
  return entry.widths
    .map((width) => `${entry.base}-${width}.webp ${width}w`)
    .join(", ");
}

export function imageFallbackSrc(src, requested = 960) {
  const entry = getImageEntry(src);
  if (!entry) return src;
  const widths = entry.widths;
  const preferred = widths.includes(requested)
    ? requested
    : widths[Math.min(1, widths.length - 1)];
  return `${entry.base}-${preferred}.webp`;
}
