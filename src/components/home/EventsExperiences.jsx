import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Camera, CalendarRange, Images, Layers } from "lucide-react";
import SectionHeading, { Accent } from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import CircuitLines, { TechBackdrop } from "../ui/CircuitArt";
import EventLightbox from "../ui/EventLightbox";
import { EASE_OUT } from "../ui/motionPresets";
import FeaturedEvent from "./events/FeaturedEvent";
import EventCard from "./events/EventCard";
import {
  DEFAULT_EVENT_YEAR,
  eventStats,
  eventYears,
} from "../../lib/events";
import { scrollToElement } from "../../lib/scroll";

export default function EventsExperiences() {
  const initialYear =
    eventYears.find((year) => year.year === DEFAULT_EVENT_YEAR) ||
    eventYears[0];

  const [activeYear, setActiveYear] = useState(initialYear);
  const [selectedId, setSelectedId] = useState(
    initialYear?.events[0]?.id ?? null,
  );
  const [lightbox, setLightbox] = useState(null);

  const selectedEvent = useMemo(() => {
    if (!activeYear) return null;
    return (
      activeYear.events.find((event) => event.id === selectedId) ||
      activeYear.events[0] ||
      null
    );
  }, [activeYear, selectedId]);

  const gridEvents = useMemo(
    () =>
      activeYear
        ? activeYear.events.filter((event) => event.id !== selectedEvent?.id)
        : [],
    [activeYear, selectedEvent],
  );

  const yearStats = useMemo(() => {
    const events = activeYear?.events ?? [];
    return {
      events: events.length,
      photos: events.reduce((sum, event) => sum + event.photos.length, 0),
      photoEvents: events.filter((event) => event.photos.length > 0).length,
    };
  }, [activeYear]);

  const handleYearChange = (year) => {
    if (year.year === activeYear?.year) return;
    setLightbox(null);
    setActiveYear(year);
    setSelectedId(year.events[0]?.id ?? null);
  };

  const handleSelect = useCallback((id) => {
    setSelectedId(id);
    window.setTimeout(
      () => {
        scrollToElement("event-detail");
      },
      90,
    );
  }, []);

  const handleOpenLightbox = useCallback((event, index = 0) => {
    setLightbox({
      photos: event.photos,
      title: event.title,
      category: event.category,
      index,
    });
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  const summary = [
    {
      value: eventStats.events,
      label: "Events archived",
      icon: CalendarRange,
    },
    {
      value: eventStats.photoEvents,
      label: "Photo stories",
      icon: Camera,
    },
    {
      value: eventStats.photos,
      label: "Photographs",
      icon: Images,
    },
    {
      value: eventStats.years,
      label: "Academic years",
      icon: Layers,
    },
  ];

  return (
    <section
      id="events"
      className="relative isolate scroll-mt-0 overflow-hidden bg-paper py-24 sm:py-28 lg:py-32"
    >
      <TechBackdrop tone="light" />
      <CircuitLines className="left-[-160px] top-[120px] h-[420px] w-[620px] rotate-180 opacity-45" />
      <CircuitLines className="right-[-160px] top-[46%] h-[420px] w-[640px] opacity-40" />

      {/* Legacy deep-link anchors */}
      <div id="activities" className="absolute left-0 top-0 scroll-mt-24" />
      <div id="gallery" className="relative scroll-mt-24" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-8"
            index="02"
            eyebrow="Events & experiences"
            title={
              <>
                Moments that moved us{" "}
                <Accent className="text-emerald-brand">forward.</Accent>
              </>
            }
            description="A living archive of the chapter — flagship festivals, workshops, outreach drives and awards, paired with the photographs that captured them across five academic years."
          />

          <Reveal
            delay={0.12}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900/10 lg:col-span-4"
          >
            {summary.map(({ value, label, icon: Icon }) => (
              <div key={label} className="bg-white/85 p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-2xl font-extrabold tracking-[-0.03em] text-forest-950">
                    {value}
                  </span>
                  <Icon
                    className="h-4 w-4 text-emerald-brand"
                    strokeWidth={2}
                  />
                </div>
                <p className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-slate-soft">
                  {label}
                </p>
              </div>
            ))}
          </Reveal>
        </div>

        {/* Year filter */}
        <div className="mt-12 sm:mt-14">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-slate-soft">
              Browse by academic year
            </p>
            <p className="hidden font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-soft sm:block">
              {yearStats.events} events · {yearStats.photoEvents} photo
              {yearStats.photoEvents === 1 ? " story" : " stories"} ·{" "}
              {yearStats.photos} photographs
            </p>
          </div>

          <div className="no-scrollbar relative mt-4 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible">
            {eventYears.map((year) => {
              const isActive = year.year === activeYear?.year;
              const photos = year.events.reduce(
                (sum, event) => sum + event.photos.length,
                0,
              );

              return (
                <button
                  key={year.year}
                  type="button"
                  onClick={() => handleYearChange(year)}
                  aria-pressed={isActive}
                  className={`relative flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-[13px] font-bold tracking-[-0.01em] transition-colors duration-300 sm:px-5 ${
                    isActive
                      ? "border-forest-900 text-paper"
                      : "border-forest-900/12 bg-white/70 text-forest-900 hover:border-forest-900/35 hover:bg-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="event-year-pill"
                      className="absolute inset-0 rounded-full bg-forest-900"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  )}
                  <span className="relative z-10">{year.year}</span>
                  {year.label && (
                    <span
                      className={`relative z-10 rounded-full px-2 py-0.5 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] ${
                        isActive
                          ? "bg-emerald-brand text-white"
                          : "bg-mint-100 text-forest-800"
                      }`}
                    >
                      {year.label}
                    </span>
                  )}
                  <span
                    className={`relative z-10 font-mono text-[10px] font-medium ${
                      isActive ? "text-mint-100/65" : "text-slate-soft"
                    }`}
                  >
                    {photos > 0 ? `${photos} photos` : `${year.events.length}`}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured event + yearly index */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeYear?.year}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EASE_OUT }}
            className="mt-8 sm:mt-10"
          >
            {selectedEvent && (
              <>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-emerald-brand">
                    Featured · {selectedEvent.year}
                  </p>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-soft sm:hidden">
                    {yearStats.events} events · {yearStats.photos} photographs
                  </p>
                </div>

                <FeaturedEvent
                  event={selectedEvent}
                  onOpenLightbox={handleOpenLightbox}
                />
              </>
            )}

            {gridEvents.length > 0 && (
              <div className="mt-14 sm:mt-16">
                <div className="flex flex-wrap items-end justify-between gap-3 border-b border-forest-900/10 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-brand">
                      More in {activeYear?.year}
                    </p>
                    <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-forest-950 sm:text-[1.75rem]">
                      Explore the rest of the year
                    </h3>
                  </div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-soft">
                    Select an event to open it above
                  </p>
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
                  {gridEvents.map((event, index) => (
                    <EventCard
                      key={event.id}
                      event={event}
                      index={index}
                      selected={event.id === selectedEvent?.id}
                      onSelect={handleSelect}
                    />
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {lightbox && (
          <EventLightbox
            photos={lightbox.photos}
            title={lightbox.title}
            category={lightbox.category}
            initialIndex={lightbox.index}
            onClose={closeLightbox}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
