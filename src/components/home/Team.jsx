import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Crown, Megaphone, Users, Wallet } from "lucide-react";
import SectionHeading, { Accent } from "../ui/SectionHeading";
import Reveal from "../ui/Reveal";
import CircuitLines, { TechBackdrop } from "../ui/CircuitArt";
import { EASE_OUT } from "../ui/motionPresets";
import TeamCard from "./TeamCard";
import {
  CORE_SECTIONS,
  FACULTY_MEMBERS,
  STUDENT_MEMBERS,
} from "../../lib/team";

const SECTION_ICONS = {
  "executive-leadership": Crown,
  "secretariat-finance": Wallet,
  "programs-outreach": Megaphone,
  "technology-creative": Users,
};

const TABS = [
  { key: "all", label: "All Members" },
  { key: "faculty", label: "Faculty Advisors" },
  { key: "students", label: "Student Core Team" },
];

function gridClassFor(count) {
  if (count <= 2) return "mx-auto grid w-full max-w-[480px] grid-cols-2 gap-4 sm:gap-5";
  if (count === 3)
    return "mx-auto grid w-full max-w-3xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5";
  if (count === 4)
    return "mx-auto grid w-full max-w-5xl grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5";
  return "mx-auto grid w-full max-w-6xl grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-5";
}

export default function Team() {
  const [activeTab, setActiveTab] = useState("all");

  const showFaculty = activeTab === "all" || activeTab === "faculty";
  const showStudents = activeTab === "all" || activeTab === "students";

  const groupedStudents = useMemo(
    () =>
      CORE_SECTIONS.map((section) => ({
        ...section,
        members: STUDENT_MEMBERS.filter(
          (member) => member.section === section.key,
        ),
      })).filter((group) => group.members.length > 0),
    [],
  );

  const tabCounts = {
    all: FACULTY_MEMBERS.length + STUDENT_MEMBERS.length,
    faculty: FACULTY_MEMBERS.length,
    students: STUDENT_MEMBERS.length,
  };

  return (
    <section
      id="team"
      className="relative isolate scroll-mt-0 overflow-hidden bg-[#f1efe8] py-24 sm:py-28 lg:py-32"
    >
      <TechBackdrop tone="light" />
      <CircuitLines className="left-[-170px] top-[-40px] h-[420px] w-[640px] rotate-180 opacity-40" />
      <CircuitLines className="bottom-[-130px] right-[-160px] h-[400px] w-[620px] opacity-40" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <SectionHeading
            className="lg:col-span-8"
            index="03"
            eyebrow="The people"
            title={
              <>
                Guided by mentors.{" "}
                <Accent className="text-emerald-brand">Led by students.</Accent>
              </>
            }
            description="Driven by visionary faculty guidance and led by dedicated student leadership — the people who plan, build and run the IEM–IETE Students' Forum."
          />

          <Reveal
            delay={0.12}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900/10 lg:col-span-4"
          >
            <div className="bg-white/85 p-4 backdrop-blur-sm">
              <p className="text-2xl font-extrabold tracking-[-0.03em] text-forest-950">
                {FACULTY_MEMBERS.length}
              </p>
              <p className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-slate-soft">
                Faculty advisors
              </p>
            </div>
            <div className="bg-white/85 p-4 backdrop-blur-sm">
              <p className="text-2xl font-extrabold tracking-[-0.03em] text-forest-950">
                {STUDENT_MEMBERS.length}
              </p>
              <p className="mt-1 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-slate-soft">
                Student leaders
              </p>
            </div>
          </Reveal>
        </div>

        {/* Tabs */}
        <Reveal
          delay={0.1}
          className="mt-10 inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-forest-900/10 bg-white/75 p-1.5 shadow-[0_12px_30px_-24px_rgba(8,47,35,0.45)] backdrop-blur-sm sm:mt-12"
          role="tablist"
          aria-label="Filter team members"
        >
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.key)}
                className={`relative flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[12px] font-bold tracking-[-0.005em] transition-colors duration-300 sm:px-5 sm:text-[13px] ${
                  isActive ? "text-paper" : "text-forest-900 hover:bg-mint-50"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="team-tab-pill"
                    className="absolute inset-0 rounded-full bg-forest-900"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
                <span
                  className={`relative z-10 font-mono text-[9.5px] font-medium ${
                    isActive ? "text-mint-100/65" : "text-slate-soft"
                  }`}
                >
                  {tabCounts[tab.key]}
                </span>
              </button>
            );
          })}
        </Reveal>

        {/* Tab content */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.28, ease: EASE_OUT }}
            className="mt-12 sm:mt-14"
          >
            {/* Faculty */}
            {showFaculty && (
              <div>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3 border-b border-forest-900/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-forest-900/10 bg-white text-emerald-brand shadow-sm">
                      <Crown className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-brand">
                        Mentorship &amp; guidance
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-forest-950 sm:text-2xl">
                        Faculty Coordinators
                      </h3>
                    </div>
                  </div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-soft">
                    {FACULTY_MEMBERS.length} members
                  </p>
                </div>

                <div className={gridClassFor(FACULTY_MEMBERS.length)}>
                  {FACULTY_MEMBERS.map((member, index) => (
                    <TeamCard key={member.id} member={member} index={index} />
                  ))}
                </div>
              </div>
            )}

            {/* Students */}
            {showStudents && (
              <div className={showFaculty ? "mt-16 sm:mt-20" : ""}>
                <div className="mb-8 flex flex-wrap items-end justify-between gap-3 border-b border-forest-900/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-forest-900/10 bg-white text-emerald-brand shadow-sm">
                      <Users className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </span>
                    <div>
                      <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-emerald-brand">
                        Student leadership
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold tracking-[-0.025em] text-forest-950 sm:text-2xl">
                        Core Committee
                      </h3>
                    </div>
                  </div>
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-600">
                    {STUDENT_MEMBERS.length} members ·{" "}
                    {groupedStudents.length} teams
                  </p>
                </div>

                <div className="flex flex-col gap-14 sm:gap-16">
                  {groupedStudents.map((group) => {
                    const Icon = SECTION_ICONS[group.key] || Users;
                    return (
                      <div key={group.key}>
                        <div className="mb-6 flex items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-forest-900 text-emerald-bright shadow-sm">
                            <Icon className="h-4 w-4" strokeWidth={1.9} />
                          </span>
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-extrabold uppercase tracking-[0.06em] text-forest-950 sm:text-[15px]">
                              {group.label}
                            </h4>
                            <p className="mt-0.5 text-xs font-medium text-slate-soft">
                              {group.tagline}
                            </p>
                          </div>
                          <span className="hidden shrink-0 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-slate-soft sm:block">
                            {String(group.members.length).padStart(2, "0")}{" "}
                            members
                          </span>
                        </div>

                        <div className={gridClassFor(group.members.length)}>
                          {group.members.map((member, index) => (
                            <TeamCard
                              key={member.id}
                              member={member}
                              index={index}
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
