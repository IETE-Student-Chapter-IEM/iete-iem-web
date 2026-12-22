import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { forumHighlights } from "../../lib/activitiesData";
import { scrollToTop as scrollToTopSmooth } from "../../lib/scroll";
import CircuitLines, { TechBackdrop } from "../ui/CircuitArt";
import Reveal from "../ui/Reveal";
import { Accent } from "../ui/SectionHeading";

const NAV_LINKS = [
  { label: "Home", to: "/#hero" },
  { label: "About the chapter", to: "/#about" },
  { label: "Events & Experiences", to: "/#events" },
  { label: "Our team", to: "/#team" },
  { label: "Join us", to: "/join-us" },
];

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

export default function Footer({ showJoinCta = true }) {
  const scrollToTop = () => {
    scrollToTopSmooth();
  };

  return (
    <footer
      id="contact"
      className="relative scroll-mt-20 overflow-hidden bg-forest-950 text-mint-50"
    >
      <TechBackdrop tone="dark" />
      <CircuitLines
        tone="dark"
        className="right-[-120px] top-8 h-[380px] w-[600px] opacity-50"
      />
      <CircuitLines
        tone="dark"
        className="bottom-[-140px] left-[-160px] h-[360px] w-[560px] rotate-180 opacity-35"
      />

      {/* Join CTA band */}
      {showJoinCta && (
      <div id="join" className="relative scroll-mt-24 border-b border-white/10">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-10 lg:py-20">
          <Reveal className="lg:col-span-8">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-bright">
              Join the chapter
            </p>
            <h2 className="mt-4 text-balance text-[clamp(1.9rem,3.6vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-paper">
              Build something that matters{" "}
              <Accent className="text-mint-200">with us.</Accent>
            </h2>
            <p className="mt-4 max-w-xl text-pretty text-sm leading-relaxed text-mint-100/70 sm:text-[15px]">
              Part of a student community exploring electronics, communication
              and computing at IEM Kolkata — through workshops, technical
              sessions and hands-on activities.
            </p>
          </Reveal>

          <Reveal
            delay={0.1}
            className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end"
          >
            <Link
              to="/join-us"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-emerald-brand px-5 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-emerald-bright"
            >
              Join us
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={2.2}
              />
            </Link>
            <a
              href="mailto:iete@iem.edu.in"
              className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-paper transition-colors duration-300 hover:border-white/50 hover:bg-white/10"
            >
              Write to us
            </a>
          </Reveal>
        </div>
      </div>
      )}

      {/* Main footer */}
      <div className="relative mx-auto max-w-[1280px] px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              className="inline-flex items-center gap-3"
              aria-label="IETE Students' Forum, IEM Kolkata — home"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-paper p-1.5 shadow-sm">
                <img
                  src="/LogoNav.png"
                  alt="IETE Student Chapter emblem"
                  width="40"
                  height="40"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-paper p-1.5 shadow-sm">
                <img
                  src="/CLogo.png"
                  alt="IEM Kolkata emblem"
                  width="40"
                  height="40"
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="h-9 w-px bg-white/15" />
              <span className="leading-none">
                <span className="block text-sm font-extrabold tracking-[-0.02em] text-paper sm:text-[15px]">
                  IETE Students' Forum
                </span>
                <span className="mt-1.5 block font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-mint-100/65">
                  IEM Kolkata
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-pretty text-sm leading-relaxed text-mint-100/68">
              Empowering students in electronics, telecommunications, and IT
              through technical events, workshops, and innovation hubs.
            </p>

            <div className="mt-6 flex items-center gap-2.5">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-mint-100/85 transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-brand hover:bg-emerald-brand hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-bright">
              Explore
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex items-center gap-1.5 text-sm text-mint-100/72 transition-colors hover:text-paper"
                  >
                    <span className="h-px w-0 bg-emerald-bright transition-all duration-300 group-hover:w-3" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-bright">
              Contact us
            </h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-bright" />
                <span className="leading-relaxed text-mint-100/78">
                  IEM Gurukul Campus, Y-12, Block EP, Sector V, Salt Lake,
                  Kolkata, West Bengal 700091
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-emerald-bright" />
                <a
                  href="mailto:iete@iem.edu.in"
                  className="text-mint-100/85 transition-colors hover:text-paper hover:underline"
                >
                  iete@iem.edu.in
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-emerald-bright" />
                <a
                  href="tel:+919876543210"
                  className="text-mint-100/85 transition-colors hover:text-paper hover:underline"
                >
                  +91 98765 43210
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-white/10 pt-4 font-mono text-[10px] uppercase tracking-[0.14em] text-mint-100/50">
              <span>Est. {forumHighlights.founded}</span>
              <span>Org. No. {forumHighlights.organizationNo}</span>
              <span>Ref. {forumHighlights.referenceNo}</span>
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-bright">
              Find us
            </h3>
            <div className="mt-5 overflow-hidden rounded-2xl border border-white/15 bg-white/5 shadow-[0_20px_40px_-28px_rgba(0,0,0,0.8)]">
              <iframe
                title="IEM Gurukul Building Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.122569738679!2d88.4312881108891!3d22.57451863281452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a02751153ddb371%3A0x816e6fee5a5aac55!2sIEM%20Gurukul%20Building!5e0!3m2!1sen!2sus!4v1789526177021!5m2!1sen!2sus"
                width="100%"
                height="168"
                style={{ border: 0, display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <a
              href="https://maps.app.goo.gl/KUYvrTczqPotPkyz7"
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-mint-100/75 transition-colors hover:text-paper"
            >
              Open in Google Maps
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-mint-100/50 sm:flex-row">
          <p className="text-center sm:text-left">
            © {new Date().getFullYear()} IETE Student Chapter · IEM Kolkata. All
            rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 font-medium uppercase tracking-[0.12em] text-mint-100/60">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-bright" />
              Designed &amp; Developed by Web Team
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-paper transition hover:border-emerald-bright hover:bg-emerald-brand active:scale-95"
            >
              <ArrowUp className="h-4 w-4" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
