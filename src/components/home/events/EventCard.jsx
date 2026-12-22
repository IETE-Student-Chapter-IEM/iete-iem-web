import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Camera,
  FileText,
  Images,
  Trophy,
} from "lucide-react";
import OptimizedImage from "../../ui/OptimizedImage";
import CategoryBadge, { CategoryIcon } from "./CategoryBadge";
import { EASE_OUT } from "../../ui/motionPresets";

/**
 * Event card in the yearly index.
 * - Events with photographs get a rich photographic cover.
 * - Events without photographs get an elegant text-only record card —
 *   never an empty image placeholder.
 */
export default function EventCard({ event, selected = false, onSelect, index = 0 }) {
  const hasPhotos = event.photos.length > 0;
  const isGalleryStory = event.source === "gallery";
  const metaParts = event.date
    ? [event.date, event.mode].filter(Boolean)
    : ["Photo story", event.year];

  const selectedClasses = selected
    ? "border-emerald-brand shadow-[0_24px_50px_-30px_rgba(28,138,84,0.6)] ring-2 ring-emerald-brand/25"
    : "border-forest-900/10 shadow-[0_12px_34px_-26px_rgba(8,47,35,0.4)] hover:border-emerald-brand/40 hover:shadow-[0_24px_46px_-28px_rgba(8,47,35,0.4)]";

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.07, ease: EASE_OUT }}
    >
      {hasPhotos ? (
        <button
          type="button"
          onClick={() => onSelect(event.id)}
          aria-pressed={selected}
          className={`group flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-white text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 ${selectedClasses}`}
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-mint-100">
            <OptimizedImage
              src={event.photos[0]}
              alt={`${event.title} — event photograph`}
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
              className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent" />

            <div className="absolute left-3 top-3">
              <CategoryBadge category={event.category} overlay />
            </div>

            <div className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-forest-950/55 px-2.5 py-1 font-mono text-[9.5px] font-medium text-white backdrop-blur-md">
              {event.source === "gallery" ? (
                <Images className="h-3 w-3" strokeWidth={2.1} />
              ) : (
                <Camera className="h-3 w-3" strokeWidth={2.1} />
              )}
              {event.photos.length}
            </div>

            {selected && (
              <div className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-brand px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-white shadow-md">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                Now viewing
              </div>
            )}
          </div>

          <div className="flex flex-1 flex-col p-4 sm:p-5">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-slate-soft">
              {metaParts.map((part, partIndex) => (
                <span key={part} className="inline-flex items-center gap-2">
                  {partIndex > 0 && (
                    <span className="h-1 w-1 rounded-full bg-forest-900/25" />
                  )}
                  {part}
                </span>
              ))}
            </div>

            <h3 className="mt-2 text-pretty text-[17px] font-extrabold leading-snug tracking-[-0.02em] text-forest-950 transition-colors duration-200 group-hover:text-emerald-brand sm:text-lg">
              {event.title}
            </h3>

            {event.subtitle && (
              <p className="mt-1 text-[13px] font-semibold leading-snug text-emerald-brand">
                {event.subtitle}
              </p>
            )}

            {event.description && (
              <p className="mt-2.5 line-clamp-2 text-[13px] leading-relaxed text-slate-soft">
                {event.description}
              </p>
            )}

            <div className="mt-auto flex items-center justify-between gap-3 pt-4">
              {event.achievement ? (
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-amber-800">
                  <Trophy className="h-3.5 w-3.5" strokeWidth={2} />
                  {event.achievement}
                </span>
              ) : (
                <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-slate-soft/70">
                  {event.year}
                </span>
              )}

              <span
                className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                  selected
                    ? "text-emerald-brand"
                    : "text-forest-900 group-hover:text-emerald-brand"
                }`}
              >
                {selected
                  ? "Viewing"
                  : isGalleryStory
                    ? "Open photos"
                    : "View event"}
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={2.2}
                />
              </span>
            </div>
          </div>
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onSelect(event.id)}
          aria-pressed={selected}
          className={`group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border bg-[#fbfaf6] p-5 text-left transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 sm:p-6 ${selectedClasses}`}
        >
          {/* Technical accents instead of a photo */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border border-forest-900/[0.06]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-4 top-4 h-2 w-2 border-r border-t border-forest-900/20"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 left-4 h-2 w-2 border-b border-l border-forest-900/20"
          />

          <div className="flex items-start justify-between gap-3">
            <CategoryBadge category={event.category} />
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-forest-900/10 bg-white text-emerald-brand shadow-sm transition-colors duration-300 group-hover:border-emerald-brand/30 group-hover:bg-mint-100">
              <CategoryIcon category={event.category} className="h-4 w-4" />
            </span>
          </div>

          <p className="mt-5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-soft">
            {metaParts.join(" · ")}
          </p>

          <h3 className="mt-2 text-pretty text-lg font-extrabold leading-snug tracking-[-0.02em] text-forest-950 transition-colors duration-200 group-hover:text-emerald-brand">
            {event.title}
          </h3>

          {event.subtitle && (
            <p className="mt-1 text-[13px] font-semibold leading-snug text-emerald-brand">
              {event.subtitle}
            </p>
          )}

          {event.description && (
            <p className="mt-2.5 line-clamp-4 text-[13px] leading-relaxed text-slate-soft">
              {event.description}
            </p>
          )}

          {event.achievement && (
            <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.1em] text-amber-800">
              <Trophy className="h-3 w-3" strokeWidth={2} />
              {event.achievement}
            </span>
          )}

          {event.highlights && event.highlights.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {event.highlights.slice(0, 3).map((highlight) => (
                <span
                  key={highlight}
                  className="rounded-full border border-forest-900/10 bg-white px-2 py-0.5 text-[10px] font-semibold text-forest-800"
                >
                  {highlight}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex items-center justify-between gap-3 pt-5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-slate-soft/70">
              <FileText className="h-3.5 w-3.5" strokeWidth={1.9} />
              Event record
            </span>
            <span
              className={`inline-flex items-center gap-1 text-xs font-bold transition-colors ${
                selected
                  ? "text-emerald-brand"
                  : "text-forest-900 group-hover:text-emerald-brand"
              }`}
            >
              {selected ? "Viewing" : "View details"}
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </span>
          </div>
        </button>
      )}
    </motion.div>
  );
}
