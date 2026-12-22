/**
 * Decorative, pointer-free technical backdrops inspired by circuit boards
 * and signal traces. Purely presentational and hidden from assistive tech.
 */

export function TechBackdrop({
  tone = "light",
  className = "",
  faded = true,
}) {
  const dark = tone === "dark";
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <div
        className={`absolute inset-0 ${dark ? "tech-grid-dark" : "tech-grid-light"} ${
          faded ? "tech-fade" : ""
        }`}
      />
    </div>
  );
}

export default function CircuitLines({
  tone = "light",
  className = "",
}) {
  const dark = tone === "dark";
  const base = dark ? "rgba(216, 231, 220, 0.16)" : "rgba(8, 47, 35, 0.14)";
  const accent = dark ? "#2ba56c" : "#1c8a54";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      fill="none"
      className={`pointer-events-none absolute ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* Static board traces */}
      <g stroke={base} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 58 H112 L144 90 H292 L326 56 H520" />
        <path d="M0 208 H72 L104 176 H232" />
        <path d="M172 400 V306 L204 274 V188 L236 156" />
        <path d="M408 0 V78 L440 110 V236 L474 270 H600" />
        <path d="M520 56 V128 L552 160 H600" />
        <path d="M232 176 H300 L328 204 V288" />
      </g>

      {/* Signal pulses */}
      <g stroke={accent} strokeWidth="1.4" strokeLinecap="round" fill="none">
        <path className="tech-trace" d="M0 208 H72 L104 176 H232" />
        <path
          className="tech-trace"
          style={{ animationDelay: "1.1s" }}
          d="M408 0 V78 L440 110 V236 L474 270 H600"
        />
      </g>

      {/* Solder pads / nodes */}
      <g fill={accent}>
        <circle className="tech-node" cx="144" cy="90" r="3.5" />
        <circle className="tech-node" cx="520" cy="56" r="4" style={{ animationDelay: "0.7s" }} />
        <circle className="tech-node" cx="104" cy="176" r="3.5" style={{ animationDelay: "1.4s" }} />
        <circle className="tech-node" cx="232" cy="176" r="3" style={{ animationDelay: "0.4s" }} />
        <circle className="tech-node" cx="328" cy="204" r="3.5" style={{ animationDelay: "1.8s" }} />
        <circle className="tech-node" cx="440" cy="110" r="3.5" style={{ animationDelay: "1s" }} />
        <circle className="tech-node" cx="474" cy="270" r="4" style={{ animationDelay: "2.1s" }} />
        <circle className="tech-node" cx="204" cy="274" r="3" style={{ animationDelay: "0.2s" }} />
      </g>

      {/* Hollow pads */}
      <g stroke={base} strokeWidth="1.2">
        <circle cx="292" cy="90" r="4" />
        <circle cx="72" cy="208" r="4" />
        <circle cx="552" cy="160" r="4" />
        <rect x="388" y="144" width="16" height="16" rx="2" />
      </g>
    </svg>
  );
}
