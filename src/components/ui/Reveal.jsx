import { motion } from "framer-motion";
import { EASE_OUT } from "./motionPresets";

/**
 * Lightweight scroll-triggered reveal. Transform effects are automatically
 * reduced by <MotionConfig reducedMotion="user"> for visitors who prefer
 * reduced motion.
 */
export default function Reveal({
  children,
  className = "",
  delay = 0,
  y = 22,
  once = true,
  amount = 0.18,
  as = "div",
  ...rest
}) {
  const Comp = motion[as] || motion.div;

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.65, delay, ease: EASE_OUT }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
