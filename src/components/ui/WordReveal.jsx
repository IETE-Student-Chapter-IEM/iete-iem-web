import { useMemo } from "react";
import { motion } from "framer-motion";
import { EASE_OUT } from "./motionPresets";

/** Staggered word-by-word reveal for editorial lead paragraphs. */
export default function WordReveal({
  text,
  className = "",
  as = "p",
  delay = 0,
  stagger = 0.02,
}) {
  const words = useMemo(() => text.trim().split(/\s+/), [text]);
  const Comp = motion[as] || motion.p;

  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="mr-[0.26em] inline-block"
          variants={{
            hidden: { opacity: 0, y: 10 },
            show: {
              opacity: 1,
              y: 0,
              transition: { duration: 0.5, ease: EASE_OUT },
            },
          }}
        >
          {word}
        </motion.span>
      ))}
    </Comp>
  );
}
