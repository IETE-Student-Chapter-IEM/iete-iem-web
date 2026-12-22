import { motion } from "framer-motion";
import { FaInstagram, FaLinkedinIn } from "react-icons/fa";
import OptimizedImage from "../ui/OptimizedImage";
import { EASE_OUT } from "../ui/motionPresets";

const TIER_META = {
  chairman: { label: "Chairman", dot: "bg-amber-500" },
  leadership: { label: "Executive", dot: "bg-amber-500" },
  coordinator: { label: "Coordinator", dot: "bg-sky-500" },
  core: { label: "Office bearer", dot: "bg-indigo-500" },
  head: { label: "Head", dot: "bg-emerald-brand" },
  advisor: { label: "Advisor", dot: "bg-slate-400" },
};

export default function TeamCard({ member, index = 0 }) {
  if (!member) return null;

  const tier = TIER_META[member.tier] || {
    label: "Member",
    dot: "bg-emerald-brand",
  };
  const hasSocials = Boolean(member.linkedin || member.instagram);

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: (index % 5) * 0.06,
        ease: EASE_OUT,
      }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest-900/10 bg-white shadow-[0_14px_36px_-28px_rgba(8,47,35,0.45)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-emerald-brand/40 hover:shadow-[0_26px_50px_-30px_rgba(8,47,35,0.45)]"
    >
      {/* Portrait */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-mint-100">
        <OptimizedImage
          src={member.image}
          alt={`${member.name} — ${member.role}`}
          sizes="(min-width: 1280px) 260px, (min-width: 1024px) 220px, (min-width: 640px) 30vw, 46vw"
          className="h-full w-full object-cover object-center transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-950/55 via-forest-950/0 to-transparent" />

        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/90 px-2.5 py-1 font-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] text-forest-950 shadow-sm backdrop-blur-sm">
          <span className={`h-1.5 w-1.5 rounded-full ${tier.dot}`} />
          {tier.label}
        </span>

        <span className="pointer-events-none absolute bottom-2.5 right-2.5 font-mono text-[9px] font-medium tracking-[0.14em] text-white/80">
          {String(member.id?.replace(/\D/g, "") || index + 1).padStart(2, "0")}
        </span>
      </div>

      {/* Details — always visible */}
      <div className="flex flex-1 flex-col p-3.5 sm:p-4">
        <h4 className="text-pretty text-[15px] font-extrabold leading-snug tracking-[-0.02em] text-forest-950 sm:text-base">
          {member.name}
        </h4>
        <p className="mt-1 text-[12px] font-bold leading-snug text-emerald-brand sm:text-[12.5px]">
          {member.role}
        </p>
        {member.department && (
          <p className="mt-1.5 font-mono text-[9px] font-medium uppercase leading-relaxed tracking-[0.08em] text-slate-soft sm:text-[9.5px]">
            {member.department}
          </p>
        )}

        {member.bio && (
          <p className="mt-2.5 text-pretty text-[11.5px] leading-relaxed text-slate-soft">
            {member.bio}
          </p>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-3">
          {hasSocials ? (
            <div className="flex items-center gap-1.5">
              {member.linkedin && (
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on LinkedIn`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-900/10 bg-mint-50 text-forest-800 transition-colors duration-200 hover:border-forest-900 hover:bg-forest-900 hover:text-paper"
                >
                  <FaLinkedinIn className="h-3 w-3" />
                </a>
              )}
              {member.instagram && (
                <a
                  href={member.instagram}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${member.name} on Instagram`}
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-forest-900/10 bg-mint-50 text-forest-800 transition-colors duration-200 hover:border-emerald-brand hover:bg-emerald-brand hover:text-white"
                >
                  <FaInstagram className="h-3 w-3" />
                </a>
              )}
            </div>
          ) : (
            <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-slate-soft/60">
              IEM–IETE · {member.section ? "Core" : "Faculty"}
            </span>
          )}

          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-emerald-brand/50 transition-transform duration-300 group-hover:scale-150"
          />
        </div>
      </div>
    </motion.article>
  );
}
