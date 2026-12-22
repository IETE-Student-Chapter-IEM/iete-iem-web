import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowUpRight,
  CalendarRange,
  Mail,
  Phone,
  Users,
} from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import Footer from "../components/layout/Footer";
import OptimizedImage from "../components/ui/OptimizedImage";
import Reveal from "../components/ui/Reveal";
import CircuitLines, { TechBackdrop } from "../components/ui/CircuitArt";
import { Accent } from "../components/ui/SectionHeading";
import { EASE_OUT } from "../components/ui/motionPresets";
import { forumHighlights } from "../lib/activitiesData";
import { eventStats } from "../lib/events";

const SOCIAL_LINKS = [
  {
    icon: FaLinkedinIn,
    href: "https://www.linkedin.com/in/iem-iete-students-forum-8b3145248/",
    label: "LinkedIn",
  },
  {
    icon: FaInstagram,
    href: "https://www.instagram.com/iemietestudentsforum/",
    label: "Instagram",
  },
  {
    icon: FaFacebookF,
    href: "https://www.facebook.com/profile.php?id=100084318941744",
    label: "Facebook",
  },
];

const EXPLORE_LINKS = [
  {
    label: "Events & experiences",
    to: "/#events",
    icon: CalendarRange,
    note: `${eventStats.events} events · ${eventStats.photos} photographs`,
  },
  {
    label: "Meet the team",
    to: "/#team",
    icon: Users,
    note: "Faculty & student leaders",
  },
  {
    label: "About the chapter",
    to: "/#about",
    icon: ArrowUpRight,
    note: "Our story & milestones",
  },
];

export default function JoinUs() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <main id="join" className="relative isolate overflow-hidden pt-[76px]">
        <TechBackdrop tone="light" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 top-24 h-[420px] w-[420px] rounded-full bg-emerald-brand/[0.09] blur-[110px]"
        />
        <CircuitLines className="right-[-140px] top-[60px] h-[420px] w-[640px] opacity-55" />
        <CircuitLines className="bottom-[-150px] left-[-160px] h-[380px] w-[580px] rotate-180 opacity-40" />

        <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14 lg:px-10 lg:py-20">
          <nav aria-label="Breadcrumb">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-soft transition-colors hover:text-forest-900"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                strokeWidth={2.1}
              />
              Back to home
            </Link>
          </nav>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="mt-7 grid grid-cols-1 overflow-hidden rounded-[2rem] border border-forest-900/10 bg-white shadow-[0_46px_100px_-64px_rgba(8,47,35,0.55)] lg:grid-cols-12"
          >
            {/* Emblem panel */}
            <div className="relative min-w-0 overflow-hidden bg-forest-950 p-7 text-paper sm:p-10 lg:col-span-5 lg:p-11">
              <TechBackdrop tone="dark" />
              <CircuitLines
                tone="dark"
                className="right-[-120px] top-[-40px] h-[320px] w-[460px] opacity-50"
              />
              <div className="relative z-10 flex h-full flex-col">
                <div className="flex items-center gap-3">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-paper p-1.5 shadow-sm">
                    <img
                      src="/LogoNav.png"
                      alt="IETE Student Chapter emblem"
                      width="48"
                      height="48"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-paper p-1.5 shadow-sm">
                    <img
                      src="/CLogo.png"
                      alt="IEM Kolkata emblem"
                      width="48"
                      height="48"
                      className="h-full w-full object-contain"
                    />
                  </span>
                  <span className="ml-1 leading-tight">
                    <span className="block text-sm font-extrabold tracking-[-0.02em] text-paper">
                      IETE Students' Forum
                    </span>
                    <span className="mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-mint-100/60">
                      IEM Kolkata
                    </span>
                  </span>
                </div>

                <p className="mt-10 font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-bright">
                  Membership
                </p>
                <h2 className="mt-4 text-balance text-[clamp(1.9rem,3.2vw,2.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-paper">
                  A community for{" "}
                  <Accent className="text-emerald-bright">
                    curious engineers.
                  </Accent>
                </h2>
                <p className="mt-4 max-w-sm text-pretty text-sm leading-relaxed text-mint-100/70">
                  Exploring electronics, communication and computing through
                  workshops, technical sessions and hands-on activities at IEM
                  Kolkata.
                </p>

                <div className="mt-9 space-y-2.5">
                  {EXPLORE_LINKS.map(
                    ({ label, to, icon: Icon, note }) => (
                      <Link
                        key={to}
                        to={to}
                        className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.045] p-3.5 transition-colors duration-300 hover:border-emerald-brand/45 hover:bg-white/[0.08]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-brand/25 bg-emerald-brand/15 text-emerald-bright">
                          <Icon className="h-4 w-4" strokeWidth={1.9} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-[13px] font-bold text-paper">
                            {label}
                          </span>
                          <span className="mt-0.5 block truncate font-mono text-[9px] uppercase tracking-[0.1em] text-mint-100/50">
                            {note}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-4 w-4 shrink-0 text-mint-100/50 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-bright"
                          strokeWidth={2}
                        />
                      </Link>
                    ),
                  )}
                </div>

                <div className="mt-auto hidden border-t border-white/10 pt-6 font-mono text-[9px] uppercase tracking-[0.16em] text-mint-100/45 lg:block">
                  Est. {forumHighlights.founded} · Org. No.{" "}
                  {forumHighlights.organizationNo}
                </div>
              </div>
            </div>

            {/* Notice panel */}
            <div className="relative flex min-w-0 flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-14 xl:p-16">
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-forest-900/20" />
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-slate-soft">
                  Registrations
                </span>
              </div>

              <h1 className="mt-5 text-balance text-[clamp(2.1rem,4.4vw,3.4rem)] font-extrabold leading-[1.02] tracking-[-0.04em] text-forest-950">
                Registration is currently{" "}
                <Accent className="text-emerald-brand">closed.</Accent>
              </h1>

              <p className="mt-5 max-w-lg text-pretty text-[15px] leading-relaxed text-slate-soft sm:text-base">
                Registration for joining the IETE Students' Forum is currently
                closed. For any queries or future opportunities, feel free to
                get in touch with us.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                <a
                  href="tel:+918100071436"
                  className="group flex items-center gap-3.5 rounded-2xl border border-forest-900/10 bg-mint-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand/45 hover:bg-white hover:shadow-[0_18px_36px_-26px_rgba(8,47,35,0.5)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-paper">
                    <Phone className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-slate-soft">
                      Call the chapter
                    </span>
                    <span className="mt-0.5 block text-sm font-extrabold tracking-[-0.01em] text-forest-950">
                      +91 81000 71436
                    </span>
                  </span>
                </a>

                <a
                  href="mailto:iete@iem.edu.in"
                  className="group flex items-center gap-3.5 rounded-2xl border border-forest-900/10 bg-mint-50 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand/45 hover:bg-white hover:shadow-[0_18px_36px_-26px_rgba(8,47,35,0.5)]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-paper">
                    <Mail className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[9px] font-medium uppercase tracking-[0.16em] text-slate-600/70">
                      Email us
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-extrabold tracking-[-0.01em] text-forest-950">
                      iete@iem.edu.in
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-9 flex flex-col gap-5 border-t border-forest-900/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-slate-soft">
                    Stay in the loop
                  </p>
                  <div className="mt-3 flex items-center gap-2.5">
                    {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={label}
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-900/10 bg-white text-forest-800 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand hover:bg-emerald-brand hover:text-white"
                      >
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>

                <Link
                  to="/"
                  className="group inline-flex w-fit items-center gap-2 rounded-full border border-forest-900/15 bg-white px-5 py-3 text-sm font-bold text-forest-900 transition-all duration-300 hover:border-forest-900/40 hover:bg-mint-50"
                >
                  Explore the website
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={2.2}
                  />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Photo strip */}
          <Reveal
            delay={0.12}
            className="mt-6 grid grid-cols-3 gap-3 sm:mt-8 sm:gap-4"
          >
            {[
              "/hero/hero-1.jpeg",
              "/hero/hero-4.jpeg",
              "/hero/hero-5.jpeg",
            ].map((src, index) => (
              <div
                key={src}
                className={`relative overflow-hidden rounded-2xl border border-forest-900/10 bg-mint-100 shadow-[0_20px_44px_-34px_rgba(8,47,35,0.5)] ${
                  index === 1 ? "aspect-[16/9]" : "aspect-[16/10]"
                }`}
              >
                <OptimizedImage
                  src={src}
                  alt="IETE Students' Forum, IEM Kolkata — chapter activity"
                  sizes="(min-width: 1024px) 400px, 33vw"
                  className="h-full w-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/45 to-transparent" />
              </div>
            ))}
          </Reveal>
        </div>
      </main>

      <Footer showJoinCta={false} />
    </div>
  );
}
