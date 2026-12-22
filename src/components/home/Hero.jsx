import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Award,
  CalendarRange,
  Camera,
  ChevronLeft,
  ChevronRight,
  Landmark,
} from "lucide-react";
import OptimizedImage from "../ui/OptimizedImage";
import CircuitLines, { TechBackdrop } from "../ui/CircuitArt";
import { EASE_OUT, fadeUp, staggerContainer } from "../ui/motionPresets";
import { eventStats } from "../../lib/events";
import { forumHighlights } from "../../lib/activitiesData";
import { imageUrl } from "../../lib/image";
import { scrollToElement } from "../../lib/scroll";

const HERO_IMAGES = [
  "/hero/hero-4.jpeg",
  "/hero/hero-1.jpeg",
  "/hero/hero-5.jpeg",
  "/hero/1.JPG",
  "/hero/2.png",
  "/hero/4.png",
  "/hero/5.png",
  "/hero/6.png",
  "/hero/7.jpeg",
  "/hero/8.jpeg",
];

const SLIDE_INTERVAL_MS = 4500;

const HERO_STATS = [
  {
    value: String(eventStats.events),
    label: "Events & experiences",
    icon: CalendarRange,
  },
  {
    value: String(eventStats.photos),
    label: "Photographs archived",
    icon: Camera,
  },
  {
    value: "2022",
    label: "Established at IEM",
    icon: Landmark,
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [visibilityTick, setVisibilityTick] = useState(0);
  const count = HERO_IMAGES.length;

  /* Advance slides; pause while the tab is hidden, and fully stop for
     visitors who prefer reduced motion (manual controls remain). */
  useEffect(() => {
    if (reduceMotion) return undefined;

    const timer = window.setTimeout(() => {
      if (!document.hidden) {
        setActive((index) => (index + 1) % count);
      }
    }, SLIDE_INTERVAL_MS);

    return () => window.clearTimeout(timer);
  }, [active, count, reduceMotion, visibilityTick]);

  useEffect(() => {
    const onVisibility = () => {
      if (!document.hidden) setVisibilityTick((tick) => tick + 1);
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  /* Prefetch the next photograph at display size */
  useEffect(() => {
    const next = HERO_IMAGES[(active + 1) % count];
    if (!next) return;
    const preload = new Image();
    preload.src = imageUrl(next, 960);
  }, [active, count]);

  const go = (direction) => {
    setActive((index) => (index + direction + count) % count);
  };

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-[100svh] w-full items-center overflow-hidden bg-paper pb-16 pt-[76px] sm:pb-20"
    >
      <TechBackdrop tone="light" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-4 h-[460px] w-[460px] rounded-full bg-emerald-brand/[0.09] blur-[110px]"
      />
      <CircuitLines className="right-[-90px] top-[66px] h-[420px] w-[640px] opacity-70" />
      <CircuitLines className="bottom-[-130px] left-[-150px] h-[360px] w-[560px] rotate-180 opacity-45" />

      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-14 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-14">
        {/* Copy & actions */}
        <motion.div
          className="lg:col-span-7"
          variants={staggerContainer(0.09, 0.08)}
          initial="hidden"
          animate="show"
        >
          <motion.div variants={fadeUp}>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-forest-900/12 bg-white/70 px-4 py-2 backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-brand opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-brand" />
              </span>
              <span className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-forest-800">
                IETE Student Chapter · IEM Kolkata
              </span>
            </span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-7 text-balance font-extrabold leading-[0.98] tracking-[-0.045em] text-forest-950"
          >
            <span className="block text-[clamp(2.35rem,5vw,4.4rem)]">
              Engineering ideas.
            </span>
            <span className="mt-1.5 block font-display text-[clamp(2.55rem,5.4vw,4.8rem)] font-normal italic leading-[1.02] tracking-[-0.025em] text-emerald-brand">
              Building what's next.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-xl text-pretty text-[15px] leading-relaxed text-slate-soft sm:text-base lg:text-[17px]"
          >
            A student community exploring electronics, communication and
            computing through workshops, technical sessions and hands-on
            activities.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <a
              href="#events"
              onClick={(event) => {
                event.preventDefault();
                scrollToElement("events");
                window.history.replaceState(null, "", "#events");
              }}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-forest-900 px-6 py-3.5 text-sm font-bold text-paper shadow-[0_18px_35px_-20px_rgba(8,47,35,0.8)] transition-colors duration-300 hover:bg-forest-800"
            >
              Explore events
              <ArrowDown
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5"
                strokeWidth={2.2}
              />
            </a>
            <Link
              to="/join-us"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-forest-900/18 bg-white/55 px-6 py-3.5 text-sm font-bold text-forest-900 backdrop-blur-sm transition-all duration-300 hover:border-forest-900/40 hover:bg-white"
            >
              Join the chapter
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </Link>
          </motion.div>

          <motion.dl
            variants={fadeUp}
            className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-forest-900/12 pt-6 sm:gap-6"
          >
            {HERO_STATS.map(({ value, label, icon: Icon }) => (
              <div key={label} className="min-w-0">
                <dt className="order-2 mt-1.5 block font-mono text-[9px] font-medium uppercase leading-relaxed tracking-[0.14em] text-slate-soft sm:text-[10px]">
                  {label}
                </dt>
                <dd className="order-1 flex items-center gap-1.5 text-2xl font-extrabold tracking-[-0.03em] text-forest-950 sm:text-[1.85rem]">
                  <Icon
                    className="h-4 w-4 shrink-0 text-emerald-brand"
                    strokeWidth={2.2}
                  />
                  {value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        {/* Layered photo composition */}
        <div className="relative mx-auto w-full max-w-[440px] lg:col-span-5 lg:max-w-[480px] xl:max-w-[520px]">
          <div className="relative aspect-[10/11] w-full select-none">
            {/* Technical guides */}
            <div
              aria-hidden="true"
              className="absolute right-[4%] top-[2%] hidden h-[80%] w-[80%] rounded-[2.2rem] border border-dashed border-forest-900/15 sm:block"
            />
            <span
              aria-hidden="true"
              className="absolute left-[44%] top-[1%] font-mono text-lg text-forest-900/25"
            >
              +
            </span>
            <span
              aria-hidden="true"
              className="absolute bottom-[8%] right-[1%] font-mono text-lg text-forest-900/25"
            >
              +
            </span>

            {/* Main frame */}
            <motion.div
              initial={{ opacity: 0, y: 26, rotate: 1.2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
              className="absolute right-0 top-0 z-10 w-[78%]"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-white/70 bg-forest-900 shadow-[0_36px_70px_-30px_rgba(8,47,35,0.55)]">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, scale: 1.045 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.05, ease: EASE_OUT }}
                    className="absolute inset-0"
                  >
                    <OptimizedImage
                      src={HERO_IMAGES[active]}
                      alt="IETE Students' Forum, IEM Kolkata — chapter activity photograph"
                      loading="eager"
                      fetchPriority={active === 0 ? "high" : "auto"}
                      sizes="(min-width: 1280px) 400px, (min-width: 1024px) 360px, (min-width: 640px) 340px, 280px"
                      className="h-full w-full object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/80 via-forest-950/5 to-transparent" />

                {/* Framing corners */}
                <span className="pointer-events-none absolute left-3 top-3 z-20 h-3.5 w-3.5 border-l-2 border-t-2 border-white/80" />
                <span className="pointer-events-none absolute right-3 top-3 z-20 h-3.5 w-3.5 border-r-2 border-t-2 border-white/80" />
                <span className="pointer-events-none absolute bottom-3 left-3 z-20 h-3.5 w-3.5 border-b-2 border-l-2 border-white/80" />
                <span className="pointer-events-none absolute bottom-3 right-3 z-20 h-3.5 w-3.5 border-b-2 border-r-2 border-white/80" />

                <div className="absolute left-4 top-4 z-20 rounded-full bg-forest-950/45 px-3 py-1.5 font-mono text-[9.5px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                  <span className="text-mint-100/70">Photo</span>{" "}
                  {String(active + 1).padStart(2, "0")} /{" "}
                  {String(count).padStart(2, "0")}
                </div>

                <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-end gap-2.5 p-4 sm:p-5">
                  <div className="min-w-0 text-right">
                    <p className="font-mono text-[8.5px] font-medium uppercase tracking-[0.2em] text-mint-100/75">
                      Chapter in action
                    </p>
                    <p className="mt-1 text-[13px] font-bold leading-tight text-white sm:text-sm">
                      IEM–IETE Students' Forum
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => go(-1)}
                      aria-label="Previous photograph"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-forest-900 active:scale-95"
                    >
                      <ChevronLeft className="h-4 w-4" strokeWidth={2.2} />
                    </button>
                    <button
                      type="button"
                      onClick={() => go(1)}
                      aria-label="Next photograph"
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition hover:bg-white hover:text-forest-900 active:scale-95"
                    >
                      <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
                    </button>
                  </div>
                </div>

                {!reduceMotion && (
                  <div className="absolute inset-x-0 bottom-0 z-30 h-[2.5px] bg-white/15">
                    <div
                      key={active}
                      className="hero-progress h-full w-full bg-emerald-bright"
                      style={{ "--slide-duration": `${SLIDE_INTERVAL_MS}ms` }}
                    />
                  </div>
                )}
              </div>
            </motion.div>

            {/* Secondary frame */}
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: EASE_OUT }}
              className="tech-float absolute bottom-0 left-0 z-20 w-[46%]"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border-[5px] border-paper bg-mint-100 shadow-[0_26px_50px_-24px_rgba(8,47,35,0.55)]">
                <OptimizedImage
                  src={HERO_IMAGES[4]}
                  alt="Students participating in an IETE Students' Forum activity"
                  loading="lazy"
                  sizes="(min-width: 1024px) 220px, 180px"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-950/85 to-transparent p-2.5 pt-8 sm:p-3">
                  <p className="font-mono text-[8px] font-medium uppercase tracking-[0.16em] text-white/90 sm:text-[9px]">
                    Est. {forumHighlights.founded}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Award card */}
            <motion.div
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: EASE_OUT }}
              className="absolute left-0 top-[8%] z-30"
            >
              <div className="flex items-center gap-2.5 rounded-2xl border border-forest-900/10 bg-white/95 px-3 py-2.5 shadow-[0_18px_40px_-22px_rgba(8,47,35,0.45)] backdrop-blur-md sm:gap-3 sm:px-3.5 sm:py-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 sm:h-9 sm:w-9">
                  <Award className="h-4 w-4" strokeWidth={2.1} />
                </span>
                <span className="leading-tight">
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.05em] text-forest-950 sm:text-xs">
                    Best ISF Award
                  </span>
                  <span className="mt-0.5 block font-mono text-[8px] uppercase tracking-[0.12em] text-slate-soft sm:text-[9px]">
                    IEM–IETE Students' Forum
                  </span>
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute bottom-6 left-10 z-10 hidden items-center gap-2.5 xl:flex">
        <span className="tech-float font-mono text-[10px] uppercase tracking-[0.2em] text-slate-soft/80">
          Scroll to explore
        </span>
        <span className="h-px w-10 bg-forest-900/20" />
      </div>
    </section>
  );
}
