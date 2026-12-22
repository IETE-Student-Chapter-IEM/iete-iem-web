import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Images,
  Maximize2,
  Trophy,
} from "lucide-react";
import OptimizedImage from "../../ui/OptimizedImage";
import Reveal from "../../ui/Reveal";
import CircuitLines, { TechBackdrop } from "../../ui/CircuitArt";
import { EASE_OUT } from "../../ui/motionPresets";
import CategoryBadge, { CategoryIcon } from "./CategoryBadge";

/* ------------------------------------------------------------------ */
/* Shared event information column                                      */
/* ------------------------------------------------------------------ */

function EventInfo({ event, showFacts = true }) {
  const meta = event.date
    ? [event.date, event.mode].filter(Boolean)
    : ["Photo story", event.year];

  const description =
    event.description ||
    (event.source === "gallery"
      ? `A photo collection from ${event.title}, preserved in the ${event.year} archive of the IEM–IETE Students' Forum.`
      : null);

  const facts = [
    event.participants && { label: "Participants", value: event.participants },
    event.institutes && { label: "Institutes", value: event.institutes },
    event.sessions && { label: "Sessions", value: event.sessions },
    event.duration && { label: "Duration", value: event.duration },
    event.speaker && { label: "Speaker", value: event.speaker },
    event.source === "gallery" && {
      label: "Academic year",
      value: event.year,
    },
    event.source === "gallery" && {
      label: "Photographs",
      value: `${event.photos.length} in archive`,
    },
  ].filter(Boolean);

  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-wrap items-center gap-2">
        <CategoryBadge category={event.category} />
        {event.achievement && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-amber-800">
            <Trophy className="h-3 w-3" strokeWidth={2} />
            {event.achievement}
          </span>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-soft">
        {meta.map((item, index) => (
          <Fragment key={item}>
            {index > 0 && (
              <span className="h-1 w-1 rounded-full bg-forest-900/25" />
            )}
            <span>{item}</span>
          </Fragment>
        ))}
      </div>

      <h3 className="mt-3 text-balance text-2xl font-extrabold leading-[1.1] tracking-[-0.03em] text-forest-950 sm:text-[1.75rem] lg:text-[1.9rem]">
        {event.title}
      </h3>

      {event.subtitle && (
        <p className="mt-2 text-pretty font-display text-lg italic leading-snug text-emerald-brand">
          {event.subtitle}
        </p>
      )}

      {description && (
        <p className="mt-4 text-pretty text-sm leading-relaxed text-slate-soft sm:text-[15px]">
          {description}
        </p>
      )}

      {showFacts && facts.length > 0 && (
        <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3.5 border-t border-forest-900/10 pt-5">
          {facts.map((fact) => (
            <div key={fact.label}>
              <dt className="font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-slate-soft/70">
                {fact.label}
              </dt>
              <dd className="mt-1 text-[13px] font-bold leading-snug text-forest-900">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      )}

      {event.speakers && (
        <div className="mt-5 rounded-2xl border border-forest-900/10 bg-mint-50 p-4">
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-emerald-brand">
            Speakers
          </p>
          <ul className="mt-2 space-y-1.5">
            {event.speakers.map((speaker) => (
              <li
                key={speaker}
                className="flex gap-2 text-xs leading-relaxed text-forest-900"
              >
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-emerald-brand" />
                {speaker}
              </li>
            ))}
          </ul>
        </div>
      )}

      {event.highlights && event.highlights.length > 0 && (
        <div className="mt-5">
          <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-slate-soft/70">
            Highlights
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {event.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full border border-forest-900/10 bg-mint-50 px-2.5 py-1 text-[11px] font-semibold text-forest-800"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Photo mosaic for events with photographs                             */
/* ------------------------------------------------------------------ */

function PhotoMosaic({ event, onOpen }) {
  const [active, setActive] = useState(0);
  const photos = event.photos;
  const count = photos.length;

  return (
    <div className="flex flex-col">
      <button
        type="button"
        onClick={() => onOpen(active)}
        aria-label={`Open photo gallery for ${event.title} at photograph ${active + 1}`}
        className="group relative block aspect-[16/10] w-full overflow-hidden rounded-[1.25rem] bg-forest-900"
      >
        <OptimizedImage
          src={photos[active]}
          alt={`${event.title} — photograph ${active + 1} of ${count}`}
          sizes="(min-width: 1024px) 640px, 100vw"
          className="h-full w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.025]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/60 via-transparent to-transparent" />

        <div className="pointer-events-none absolute left-3.5 top-3.5 rounded-full border border-white/20 bg-forest-950/55 px-3 py-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-white backdrop-blur-md">
          {event.gallery?.title || "Photo collection"}
        </div>

        <span className="pointer-events-none absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-forest-950/50 text-white backdrop-blur-md transition-colors duration-300 group-hover:border-emerald-brand group-hover:bg-emerald-brand">
          <Maximize2 className="h-4 w-4" strokeWidth={2} />
        </span>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3.5 sm:p-4">
          <span className="rounded-full bg-forest-950/55 px-3 py-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-white backdrop-blur-md">
            {String(active + 1).padStart(2, "0")} /{" "}
            {String(count).padStart(2, "0")}
          </span>
          <span className="hidden items-center gap-1.5 rounded-full bg-white/92 px-3 py-1.5 text-xs font-bold text-forest-950 shadow-sm sm:inline-flex">
            Click to enlarge
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
          </span>
        </div>
      </button>

      <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-0.5">
        {photos.map((photo, index) => (
          <button
            key={`${photo}-${index}`}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show photograph ${index + 1} of ${count}`}
            aria-current={index === active}
            className={`relative h-14 w-[4.5rem] shrink-0 overflow-hidden rounded-lg border-2 bg-mint-100 transition-all duration-200 sm:h-16 sm:w-24 ${
              index === active
                ? "border-emerald-brand opacity-100 shadow-[0_8px_18px_-12px_rgba(8,47,35,0.6)]"
                : "border-transparent opacity-60 hover:opacity-100"
            }`}
          >
            <OptimizedImage
              src={photo}
              alt=""
              sizes="96px"
              className="h-full w-full object-cover"
            />
          </button>
        ))}
      </div>

      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[9.5px] font-medium uppercase tracking-[0.14em] text-slate-soft">
          {count} photographs in this collection
        </p>
        <button
          type="button"
          onClick={() => onOpen(0)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-brand transition-colors hover:text-forest-900"
        >
          <Images className="h-3.5 w-3.5" strokeWidth={2} />
          Browse all {count} photos
        </button>
      </div>
    </div>
  );
}

function PhotoFeature({ event, onOpenLightbox }) {
  return (
    <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
      <div className="min-w-0 bg-[#f1efe8] p-3 sm:p-4 lg:col-span-7 lg:p-5">
        <PhotoMosaic
          event={event}
          onOpen={(index) => onOpenLightbox(event, index)}
        />
      </div>
      <div className="flex min-w-0 flex-col p-6 sm:p-8 lg:col-span-5 lg:p-9 xl:p-10">
        <EventInfo event={event} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Elegant text-only feature for events without photographs             */
/* ------------------------------------------------------------------ */

function RecordRows({ event }) {
  const rows = [
    { label: "Mode", value: event.mode },
    { label: "Category", value: event.category },
    { label: "Duration", value: event.duration },
    { label: "Participants", value: event.participants },
    { label: "Institutes", value: event.institutes },
    { label: "Speaker", value: event.speaker },
    { label: "Speakers", value: event.speakers },
  ].filter((row) => row.value);

  return (
    <dl className="mt-5 space-y-3">
      {rows.map((row) => (
        <div
          key={row.label}
          className="grid grid-cols-[86px_1fr] gap-3 text-[13px] leading-relaxed"
        >
          <dt className="pt-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-mint-100/45">
            {row.label}
          </dt>
          <dd className="font-semibold text-paper">
            {Array.isArray(row.value) ? (
              <ul className="space-y-1.5 font-medium text-mint-100/85">
                {row.value.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-emerald-bright" />
                    {item}
                  </li>
                ))}
              </ul>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}

      {event.achievement && (
        <div className="grid grid-cols-[86px_1fr] gap-3 text-[13px] leading-relaxed">
          <dt className="pt-1.5 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-mint-100/45">
            Award
          </dt>
          <dd>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-xs font-bold text-amber-200">
              <Trophy className="h-3.5 w-3.5" strokeWidth={2} />
              {event.achievement}
            </span>
          </dd>
        </div>
      )}
    </dl>
  );
}

function TextFeature({ event }) {
  return (
    <div className="grid grid-cols-1 gap-0 lg:grid-cols-12">
      <div className="min-w-0 p-6 sm:p-8 lg:col-span-7 lg:p-10">
        <EventInfo event={event} showFacts={false} />
      </div>

      <div className="relative min-w-0 overflow-hidden bg-forest-950 p-6 text-paper sm:p-8 lg:col-span-5 lg:p-10">
        <TechBackdrop tone="dark" />
        <CircuitLines
          tone="dark"
          className="right-[-100px] top-[-50px] h-[280px] w-[400px] opacity-55"
        />
        <div className="relative z-10 flex h-full flex-col">
          <div className="flex items-center justify-between gap-3">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-bright">
              Event record
            </p>
            <CategoryIcon
              category={event.category}
              className="h-4 w-4 text-emerald-bright"
            />
          </div>

          {event.date && (
            <div className="mt-5 border-b border-white/10 pb-5">
              <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-mint-100/45">
                Date
              </p>
              <p className="mt-2 text-balance font-display text-[clamp(1.8rem,3vw,2.35rem)] italic leading-[1.12] text-paper">
                {event.date}
              </p>
            </div>
          )}

          <RecordRows event={event} />

          <div className="mt-auto pt-8">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-mint-100/40">
              IEM–IETE Students' Forum · {event.year}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Sub-events (e.g. AURORA programme line-up)                           */
/* ------------------------------------------------------------------ */

function SubEvents({ event }) {
  const subs = event.subEvents;
  if (!subs || subs.length === 0) return null;

  return (
    <div className="border-t border-forest-900/10 bg-[#fbfaf6] p-6 sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-brand">
            Inside the flagship
          </p>
          <h4 className="mt-2 text-xl font-extrabold tracking-[-0.025em] text-forest-950 sm:text-2xl">
            Programme line-up
          </h4>
        </div>
        <p className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-slate-soft">
          {subs.length} sub-events
        </p>
      </div>

      <div className="mt-6 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {subs.map((sub, index) => (
          <Reveal
            key={sub.title}
            delay={Math.min(index, 2) * 0.06}
            amount={0.1}
            className="flex h-full flex-col rounded-2xl border border-forest-900/10 bg-white p-4 shadow-[0_12px_28px_-24px_rgba(8,47,35,0.4)] sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-emerald-brand">
                Day {String(index + 1).padStart(2, "0")}
              </span>
              {sub.participants && (
                <span className="rounded-full bg-mint-100 px-2 py-0.5 font-mono text-[9px] font-medium text-forest-800">
                  {sub.participants} participants
                </span>
              )}
            </div>
            <h5 className="mt-3 text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-forest-950">
              {sub.title}
            </h5>
            <p className="mt-1 font-mono text-[9.5px] font-medium uppercase tracking-[0.1em] text-slate-soft">
              {sub.date}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-slate-soft">
              {sub.description}
            </p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Featured event shell                                                 */
/* ------------------------------------------------------------------ */

export default function FeaturedEvent({ event, onOpenLightbox }) {
  if (!event) return null;
  const hasPhotos = event.photos.length > 0;

  return (
    <div id="event-detail" className="scroll-mt-0" aria-live="polite">
      <div className="overflow-hidden rounded-[2rem] border border-forest-900/10 bg-white shadow-[0_42px_90px_-60px_rgba(8,47,35,0.5)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            {hasPhotos ? (
              <PhotoFeature event={event} onOpenLightbox={onOpenLightbox} />
            ) : (
              <TextFeature event={event} />
            )}
            {event.subEvents && event.subEvents.length > 0 && (
              <SubEvents event={event} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
