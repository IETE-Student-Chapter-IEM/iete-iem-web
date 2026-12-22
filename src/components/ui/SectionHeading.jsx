import Reveal from "./Reveal";

/**
 * Consistent editorial section heading:
 * technical index + eyebrow, strong sans headline with an optional serif
 * italic accent, and a short supporting description.
 */
export default function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
  className = "",
}) {
  const dark = theme === "dark";
  const centered = align === "center";

  return (
    <div
      className={`${centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"} ${className}`}
    >
      <Reveal
        className={`flex items-center gap-3 ${centered ? "justify-center" : ""}`}
        y={12}
      >
        {index && (
          <span
            className={`font-mono text-[11px] font-medium tracking-[0.16em] ${
              dark ? "text-emerald-bright" : "text-emerald-brand"
            }`}
          >
            {index}
          </span>
        )}
        <span
          className={`h-px w-8 ${dark ? "bg-white/25" : "bg-forest-900/20"}`}
        />
        <span
          className={`font-mono text-[10px] font-medium uppercase tracking-[0.22em] sm:text-[11px] ${
            dark ? "text-mint-100/75" : "text-slate-soft"
          }`}
        >
          {eyebrow}
        </span>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          className={`mt-5 text-balance text-[clamp(2rem,4.4vw,3.5rem)] font-extrabold leading-[1.05] tracking-[-0.035em] ${
            dark ? "text-paper" : "text-forest-950"
          }`}
        >
          {title}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.14}>
          <p
            className={`mt-5 text-pretty text-[15px] leading-relaxed sm:text-base ${
              dark ? "text-mint-100/72" : "text-slate-soft"
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  );
}

/** Serif italic accent used inside headlines. */
export function Accent({ children, className = "" }) {
  return (
    <span
      className={`font-display font-normal italic tracking-[-0.01em] ${className}`}
    >
      {children}
    </span>
  );
}
