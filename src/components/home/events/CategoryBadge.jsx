import {
  Cpu,
  HeartHandshake,
  Landmark,
  Lightbulb,
  Mic,
  Sparkles,
  Trophy,
} from "lucide-react";
import { iconKeyFor, toneFor } from "../../../lib/events";

const ICONS = {
  trophy: Trophy,
  sparkles: Sparkles,
  cpu: Cpu,
  mic: Mic,
  bulb: Lightbulb,
  heart: HeartHandshake,
  landmark: Landmark,
};

export function CategoryIcon({ category, className = "h-4 w-4" }) {
  const Icon = ICONS[iconKeyFor(category)] || Sparkles;
  return <Icon className={className} strokeWidth={1.9} />;
}

export default function CategoryBadge({
  category,
  overlay = false,
  className = "",
}) {
  const tone = toneFor(category);

  if (overlay) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border border-white/50 bg-white/92 px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] text-forest-950 shadow-sm backdrop-blur-sm ${className}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
        {category}
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[9px] font-semibold uppercase tracking-[0.12em] ${tone.chip} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
      {category}
    </span>
  );
}
