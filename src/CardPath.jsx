// CardPath.jsx
import { useRef, useMemo } from "react";
import { motion } from "motion/react";
import { useWindowSize } from "./useWindowSize";

// Build the curve from fractions of the viewport, so it scales with the window.
function buildPath(w, h) {
  const px = (f) => Math.round(w * f);
  const py = (f) => Math.round(h * f);
  return [
    `M ${px(0.04)} ${py(0.5)}`,
    `C ${px(0.18)} ${py(0.1)}, ${px(0.32)} ${py(0.9)}, ${px(0.5)} ${py(0.5)}`,
    `S ${px(0.82)} ${py(0.1)}, ${px(0.96)} ${py(0.5)}`,
  ].join(" ");
}

export default function CardPath() {
  const { w, h } = useWindowSize();
  const pathRef = useRef(null);
  const d = useMemo(() => buildPath(w, h), [w, h]);

  return (
    <div className="path-stage">
      <svg
        className="path-svg"
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        role="presentation"
      >
        <motion.path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );
}