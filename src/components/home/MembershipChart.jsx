import { motion } from "framer-motion";
import { membershipStats } from "../../lib/activitiesData";
import Reveal from "../ui/Reveal";
import { EASE_OUT } from "../ui/motionPresets";

const numeric = (value) => parseInt(String(value), 10) || 0;

export default function MembershipChart() {
  const latest = membershipStats[membershipStats.length - 1];
  const max = Math.max(...membershipStats.map((stat) => numeric(stat.students))) * 1.15;

  return (
    <Reveal
      amount={0.15}
      className="mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.035] sm:mt-20"
    >
      <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-end lg:gap-10 lg:p-10">
        <div className="lg:col-span-4">
          <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-emerald-bright">
            Growing together
          </p>
          <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.03em] text-paper sm:text-[1.75rem]">
            Membership journey
          </h3>
          <p className="mt-3 max-w-sm text-pretty text-sm leading-relaxed text-mint-100/65">
            Student membership across academic years — from the chapter's
            founding year to the present day.
          </p>
          <div className="mt-6 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-[-0.04em] text-paper">
              {latest?.students}
            </span>
            <span className="text-xs font-medium text-mint-100/60">
              members in {latest?.year}
            </span>
          </div>
        </div>

        <div className="lg:col-span-8" aria-label="Student membership by academic year">
          <div className="relative flex h-48 items-end gap-2 sm:gap-4">
            {/* Guide lines */}
            {[25, 50, 75, 100].map((line) => (
              <span
                key={line}
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 border-t border-dashed border-white/[0.08]"
                style={{ bottom: `${line}%` }}
              />
            ))}

            {membershipStats.map((stat, index) => {
              const height = Math.max(
                (numeric(stat.students) / max) * 100,
                5,
              );
              const isLatest = index === membershipStats.length - 1;
              const isPrevious = index === membershipStats.length - 2;

              return (
                <div
                  key={stat.year}
                  className="relative flex h-full flex-1 items-end justify-center"
                >
                  <span
                    className={`absolute left-1/2 -translate-x-1/2 font-mono text-[10px] font-medium sm:text-[11px] ${
                      isLatest ? "text-emerald-bright" : "text-mint-100/70"
                    }`}
                    style={{ bottom: `calc(${height}% + 7px)` }}
                  >
                    {stat.students}
                  </span>
                  {/* Animate with scaleY (not height): transform-only
                      animation stays on the compositor and avoids Framer
                      Motion's height measurement, which temporarily resets
                      window scroll and can interrupt smooth-scrolling. */}
                  <div
                    className="flex min-h-2.5 w-full max-w-[44px] items-end"
                    style={{ height: `${height}%` }}
                  >
                    <motion.div
                      initial={{ scaleY: 0 }}
                      whileInView={{ scaleY: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{
                        duration: 0.85,
                        delay: 0.06 * index,
                        ease: EASE_OUT,
                      }}
                      className={`h-full w-full origin-bottom rounded-t-[5px] ${
                        isLatest
                          ? "bg-emerald-bright"
                          : isPrevious
                            ? "bg-emerald-brand/80"
                            : "bg-emerald-brand/45"
                      }`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex gap-2 border-t border-white/10 pt-3 sm:gap-4">
            {membershipStats.map((stat, index) => (
              <span
                key={stat.year}
                className={`flex-1 text-center font-mono text-[9px] tracking-tight sm:text-[10px] ${
                  index === membershipStats.length - 1
                    ? "text-paper"
                    : "text-mint-100/55"
                }`}
              >
                {stat.year}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
