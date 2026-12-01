import { useRef, useMemo } from "react";
import { motion } from "motion/react";
import { useWindowSize } from "./useWindowSize";
import { SRC_W, SRC_H, SRC_D, scalePath } from "./pathData";
import './App.css'

function buildPath(w, h) {
  const px = (f) => Math.round(w * f);
  const py = (f) => Math.round(h * f);
  return [
    `M ${px(0.04)} ${py(0.5)}`,
    `C ${px(0.18)} ${py(0.1)}, ${px(0.32)} ${py(0.9)}, ${px(0.5)} ${py(0.5)}`,
    `S ${px(0.82)} ${py(0.1)}, ${px(0.96)} ${py(0.5)}`,
  ].join(" ");
}

const PAD_X = 12;

function App() {


const { w, h } = useWindowSize();
  const pathRef = useRef(null);

 const d = useMemo(() => {
  const sx = (w - PAD_X * 2) / SRC_W;
  const sy = h / SRC_H;
  return scalePath(SRC_D, sx, sy, PAD_X, 0);
}, [w, h]);

  return (
    <main className="page">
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
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </svg>
    </div>
    </main>
  )
}

export default App
