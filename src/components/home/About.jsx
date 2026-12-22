import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { BookOpen, FlaskConical, Users } from "lucide-react";
import SectionHeading, { Accent } from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import WordReveal from "../ui/WordReveal";
import CircuitLines, { TechBackdrop } from "../ui/CircuitArt";
import MembershipChart from "./MembershipChart";
import { forumHighlights } from "../../lib/activitiesData";

const introText =
  "IETE Student Forum is a student-driven community bringing together curious minds interested in electronics, communication, computing and emerging technologies.";

const bodyText =
  "We create a space where students learn beyond the classroom through technical sessions, workshops, hands-on projects and collaborative activities. Our aim is simple: to turn curiosity into practical skills, ideas into experiments and students into confident builders.";

const PILLARS = [
  { title: "Technical sessions", icon: BookOpen },
  { title: "Workshops & projects", icon: FlaskConical },
  { title: "Collaborative activities", icon: Users },
];

const editions = forumHighlights.magazines.map(
  (magazine) => magazine.split("—")[1]?.trim() || magazine,
);

const FACTS = [
  { label: "Founded", value: forumHighlights.founded },
  { label: "Organization no.", value: forumHighlights.organizationNo },
  { label: "Reference no.", value: forumHighlights.referenceNo },
  {
    label: "Flagship event",
    value: forumHighlights.flagshipEvent,
    note: `Latest · ${forumHighlights.latestFlagship}`,
  },
];

export default function About() {
  const reduceMotion = useReducedMotion();
  const logoRef = useRef(null);
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(pointerY, [0, 1], [5, -5]), {
    stiffness: 140,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [0, 1], [-6, 6]), {
    stiffness: 140,
    damping: 18,
  });

  const handleLogoMove = (event) => {
    if (reduceMotion || !logoRef.current) return;
    const rect = logoRef.current.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width);
    pointerY.set((event.clientY - rect.top) / rect.height);
  };

  const handleLogoLeave = () => {
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      id="about"
      className="relative isolate scroll-mt-0 overflow-hidden bg-forest-950 py-24 text-paper sm:py-28 lg:py-32"
    >
      <TechBackdrop tone="dark" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 h-[520px] w-[520px] rounded-full bg-emerald-brand/15 blur-[130px]"
      />
      <CircuitLines
        tone="dark"
        className="right-[-140px] top-[-30px] h-[460px] w-[700px] opacity-45"
      />
      <CircuitLines
        tone="dark"
        className="bottom-[-170px] left-[-170px] h-[420px] w-[640px] rotate-180 opacity-35"
      />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-12 xl:gap-16">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading
              theme="dark"
              index="01"
              eyebrow="About the chapter"
              title={
                <>
                  Where curious minds learn to{" "}
                  <Accent className="text-emerald-bright">build.</Accent>
                </>
              }
            />

            <WordReveal
              text={introText}
              className="mt-8 max-w-2xl text-pretty text-lg font-semibold leading-relaxed text-paper sm:text-xl lg:text-[22px] lg:leading-[1.55]"
            />

            <Reveal delay={0.05} className="my-7 flex items-center gap-3">
              <span className="h-px w-16 bg-emerald-brand/70" />
              <span className="h-1.5 w-1.5 rotate-45 bg-emerald-brand" />
            </Reveal>

            <Reveal delay={0.08}>
              <p className="max-w-2xl text-pretty text-[15px] leading-relaxed text-mint-100/72 sm:text-base">
                {bodyText}
              </p>
            </Reveal>

            <div className="mt-10 grid gap-3.5 sm:grid-cols-3 sm:gap-4">
              {PILLARS.map(({ title, icon: Icon }, index) => (
                <Reveal
                  key={title}
                  delay={0.1 + index * 0.07}
                  className="group rounded-2xl border border-white/10 bg-white/[0.045] p-4 transition-colors duration-300 hover:border-emerald-brand/40 hover:bg-white/[0.07] sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-brand/25 bg-emerald-brand/15 text-emerald-bright">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <span className="font-mono text-[10px] text-mint-100/40">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-5 text-sm font-bold leading-snug text-paper">
                    {title}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Emblem & facts */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-full max-w-[440px] lg:max-w-none"
            >
              <div
                ref={logoRef}
                onMouseMove={handleLogoMove}
                onMouseLeave={handleLogoLeave}
                style={{ perspective: 1100 }}
              >
                <motion.div
                  style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                  className="corner-ticks relative rounded-[2rem] border border-white/12 bg-white/[0.055] p-3.5 text-emerald-bright/60 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] backdrop-blur-sm sm:p-4"
                >
                  <div className="flex items-center justify-between px-2 pb-3 pt-1">
                    <span className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-mint-100/60">
                      Official chapter emblem
                    </span>
                    <span className="rounded-full border border-emerald-brand/30 bg-emerald-brand/15 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-emerald-bright">
                      Est. 2022
                    </span>
                  </div>

                  <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden rounded-[1.4rem] bg-paper p-6 sm:p-9">
                    <div
                      aria-hidden="true"
                      className="tech-grid-light tech-fade absolute inset-0 opacity-70"
                    />
                    <img
                      src="/Logo.jpg"
                      alt="IEM–IETE Students' Forum official emblem"
                      width="520"
                      height="520"
                      loading="lazy"
                      decoding="async"
                      className="relative z-10 h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-3.5">
                    <div>
                      <p className="text-sm font-bold text-paper">
                        IEM–IETE Students' Forum
                      </p>
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-mint-100/50">
                        IEM Kolkata · Chapter {forumHighlights.organizationNo}
                      </p>
                    </div>
                    <img
                      src="/CLogo.png"
                      alt="IEM Kolkata"
                      width="40"
                      height="40"
                      loading="lazy"
                      className="h-9 w-9 shrink-0 rounded-lg bg-paper object-contain p-1"
                    />
                  </div>
                </motion.div>
              </div>

              {/* Institutional facts */}
              <div className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                {FACTS.map((fact) => (
                  <div key={fact.label} className="bg-forest-950/90 p-4">
                    <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-mint-100/50">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-[13px] font-bold leading-snug text-paper">
                      {fact.value}
                    </p>
                    {fact.note && (
                      <p className="mt-0.5 font-mono text-[9px] uppercase tracking-[0.08em] text-emerald-bright/85">
                        {fact.note}
                      </p>
                    )}
                  </div>
                ))}
                <div className="col-span-2 bg-forest-950/90 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-mint-100/50">
                      Chapter magazine
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-emerald-bright/85">
                      {forumHighlights.magazines.length} editions
                    </p>
                  </div>
                  <p className="mt-1.5 text-[13px] font-bold leading-snug text-paper">
                    Harmony
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-mint-100/55">
                    {editions.join(" · ")}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        <MembershipChart />
      </div>
    </section>
  );
}
