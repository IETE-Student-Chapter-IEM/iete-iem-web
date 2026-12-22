import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { EASE_OUT } from "../ui/motionPresets";
import { scrollToElement, scrollToTop } from "../../lib/scroll";

const NAV_LINKS = [
  { label: "Home", hash: "hero" },
  { label: "About", hash: "about" },
  { label: "Events", hash: "events" },
  { label: "Team", hash: "team" },
  { label: "Contact", hash: "contact" },
];

const OFFSET = 140;

export default function Navbar() {
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const [menuState, setMenuState] = useState({ open: false, path: pathname });
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const lockRef = useRef(false);
  const lockTimer = useRef(null);

  /* The menu closes automatically whenever the route changes. */
  const open = menuState.open && menuState.path === pathname;
  const setOpen = useCallback(
    (value) => {
      setMenuState((prev) => ({
        open: typeof value === "function" ? value(prev.open && prev.path === pathname) : value,
        path: pathname,
      }));
    },
    [pathname],
  );

  const computeActive = useCallback(() => {
    if (window.scrollY < 80) return "hero";

    let current = "hero";
    for (const link of NAV_LINKS) {
      const el = document.getElementById(link.hash);
      if (el && el.getBoundingClientRect().top <= OFFSET) {
        current = link.hash;
      }
    }

    const atBottom =
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4;
    if (atBottom) current = "contact";

    return current;
  }, []);

  /* Scroll state + scroll-spy */
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 16);
      if (!lockRef.current && pathname === "/") {
        setActiveSection(computeActive());
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const onResize = () => {
      if (!lockRef.current && pathname === "/") {
        setActiveSection(computeActive());
      }
    };
    window.addEventListener("resize", onResize);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [computeActive, pathname]);

  /* Release the click lock if the visitor starts scrolling manually */
  useEffect(() => {
    const release = () => {
      if (!lockRef.current) return;
      lockRef.current = false;
      if (lockTimer.current) {
        clearTimeout(lockTimer.current);
        lockTimer.current = null;
      }
      if (pathname === "/") setActiveSection(computeActive());
    };

    window.addEventListener("wheel", release, { passive: true });
    window.addEventListener("touchmove", release, { passive: true });
    return () => {
      window.removeEventListener("wheel", release);
      window.removeEventListener("touchmove", release);
    };
  }, [computeActive, pathname]);

  /* Mobile menu: scroll lock + Escape to close */
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  useEffect(
    () => () => {
      if (lockTimer.current) clearTimeout(lockTimer.current);
    },
    [],
  );

  const lockActive = (hash) => {
    if (pathname !== "/") return;
    setActiveSection(hash);
    lockRef.current = true;
    if (lockTimer.current) clearTimeout(lockTimer.current);
    lockTimer.current = window.setTimeout(() => {
      lockRef.current = false;
      lockTimer.current = null;
      setActiveSection(computeActive());
    }, 900);
  };

  const handleNavClick = (hash, event) => {
    lockActive(hash);
    const wasOpen = open;
    setOpen(false);

    if (!isHome) return; // React Router <Link> navigates to /#hash

    event.preventDefault();
    window.setTimeout(
      () => {
        scrollToElement(hash);
        window.history.replaceState(null, "", `#${hash}`);
      },
      wasOpen ? 120 : 0,
    );
  };

  const handleBrandClick = (event) => {
    setOpen(false);
    if (!isHome) return;
    event.preventDefault();
    lockActive("hero");
    scrollToTop();
    window.history.replaceState(null, "", "/");
  };

  const solid = scrolled || open || !isHome;

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300 ${
        solid
          ? "border-b border-forest-900/10 bg-paper/92 shadow-[0_10px_30px_-26px_rgba(8,47,35,0.6)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="relative z-50 mx-auto flex h-[76px] max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-10"
      >
        {/* Brand */}
        <Link
          to="/"
          onClick={handleBrandClick}
          className="group flex min-w-0 shrink-0 items-center gap-2.5"
          aria-label="IETE Students' Forum, IEM Kolkata — home"
        >
          <span className="flex items-center gap-1.5">
            <img
              src="/LogoNav.png"
              alt="IETE Student Chapter emblem"
              width="40"
              height="40"
              className="h-9 w-9 object-contain transition-transform duration-500 group-hover:-rotate-3 sm:h-10 sm:w-10"
            />
            <img
              src="/CLogo.png"
              alt="IEM Kolkata emblem"
              width="40"
              height="40"
              className="h-9 w-9 object-contain transition-transform duration-500 group-hover:rotate-3 sm:h-10 sm:w-10"
            />
          </span>
          <span className="hidden h-8 w-px bg-forest-900/15 min-[380px]:block" />
          <span className="hidden leading-none min-[380px]:block">
            <span className="block text-[13px] font-extrabold tracking-[-0.02em] text-forest-950 sm:text-[15px]">
              IETE Students' Forum
            </span>
            <span className="mt-1 block font-mono text-[9px] font-medium uppercase tracking-[0.2em] text-slate-soft">
              IEM Kolkata
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = isHome && activeSection === link.hash;
            const Tag = isHome ? "a" : Link;
            const linkProps = isHome
              ? {
                  href: `#${link.hash}`,
                  onClick: (event) => handleNavClick(link.hash, event),
                }
              : { to: `/#${link.hash}` };

            return (
              <Tag
                key={link.hash}
                {...linkProps}
                className={`relative px-3 py-2 text-[11.5px] font-bold uppercase tracking-[0.13em] transition-colors duration-200 xl:px-3.5 ${
                  isActive
                    ? "text-forest-950"
                    : "text-slate-soft hover:text-forest-900"
                }`}
              >
                {link.label}
                <span
                  className={`absolute inset-x-3 -bottom-[2px] h-[2px] origin-left rounded-full bg-emerald-brand transition-transform duration-300 ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Tag>
            );
          })}

          <Link
            to="/join-us"
            onClick={() => setOpen(false)}
            className="group ml-3 inline-flex items-center gap-2.5 rounded-full bg-forest-900 py-1.5 pl-4 pr-1.5 text-[11px] font-bold uppercase tracking-[0.13em] text-paper transition-colors duration-300 hover:bg-forest-800 xl:ml-5"
          >
            Join us
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-brand text-white transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </span>
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-forest-900/15 bg-white/70 text-forest-950 backdrop-blur transition hover:border-forest-900/35 active:scale-95 lg:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? (
            <X className="h-5 w-5" strokeWidth={2} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={2} />
          )}
        </button>
      </nav>
    </header>

      {/* Mobile menu — sibling of the header so its backdrop-filter
          cannot become the containing block for this fixed overlay. */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_OUT }}
            className="fixed inset-x-0 bottom-0 top-[76px] z-40 overflow-y-auto border-t border-forest-900/10 bg-paper/97 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex min-h-full max-w-[640px] flex-col justify-between px-6 pb-10 pt-6 sm:px-10">
              <div>
                {NAV_LINKS.map((link, index) => {
                  const isActive = isHome && activeSection === link.hash;
                  const Tag = isHome ? "a" : Link;
                  const linkProps = isHome
                    ? {
                        href: `#${link.hash}`,
                        onClick: (event) => handleNavClick(link.hash, event),
                      }
                    : {
                        to: `/#${link.hash}`,
                        onClick: () => handleNavClick(link.hash, { preventDefault() {} }),
                      };

                  return (
                    <motion.div
                      key={link.hash}
                      initial={{ opacity: 0, x: -18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 + index * 0.045,
                        duration: 0.35,
                        ease: EASE_OUT,
                      }}
                    >
                      <Tag
                        {...linkProps}
                        className="group flex items-center justify-between border-b border-forest-900/10 py-4"
                      >
                        <span className="flex items-baseline gap-3.5">
                          <span className="font-mono text-[11px] text-emerald-brand">
                            0{index + 1}
                          </span>
                          <span
                            className={`text-2xl font-extrabold tracking-[-0.02em] transition-colors ${
                              isActive
                                ? "text-emerald-brand"
                                : "text-forest-950 group-hover:text-forest-700"
                            }`}
                          >
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className="h-5 w-5 text-slate-soft transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-brand"
                          strokeWidth={2}
                        />
                      </Tag>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-forest-900/10 pt-6">
                <Link
                  to="/join-us"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between rounded-full bg-forest-900 px-5 py-3.5 text-sm font-bold uppercase tracking-[0.1em] text-paper transition hover:bg-forest-800"
                >
                  <span>Join the Chapter</span>
                  <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
                </Link>
                <p className="mt-5 text-center font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-slate-soft">
                  IETE Student Chapter · IEM Kolkata
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
