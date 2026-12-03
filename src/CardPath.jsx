// CardPath.jsx
import { useRef, useMemo, useState, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
import { useWindowSize } from './useWindowSize';
import { SRC_W, SRC_H, SRC_D, transformPath } from './pathData';
import CardList from './CardList';
import weeks from './data/weeks.json';

const PAD = 12;

export default function CardPath() {
  const { w, h } = useWindowSize();
  const pathRef = useRef(null);
  const [layout, setLayout] = useState({ points: [], cardWidth: 0 });

  const portrait = w < h;

  const d = useMemo(() => {
    return portrait
      ? transformPath(SRC_D, {
          rotate: true,
          sx: w / SRC_H,
          sy: (h - PAD * 2) / SRC_W,
          oy: PAD,
        })
      : transformPath(SRC_D, {
          sx: (w - PAD * 2) / SRC_W,
          sy: h / SRC_H,
          ox: PAD,
        });
  }, [w, h, portrait]);

  // Measure the rendered path and place one card per week at even intervals.
  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    const spacing = length / weeks.length;

    // (i + 0.5) centres each card in its own equal slice of the path, so the
    // gaps are even and the first and last cards don't hang off the ends.
    const points = weeks.map((_, i) => {
      const { x, y } = path.getPointAtLength(spacing * (i + 0.5));
      return { x, y };
    });

    setLayout({ points, cardWidth: Math.min(spacing * 0.6, 120) });
  }, [d]);

  return (
    <div className="path-stage">
      <svg
        className="path-svg"
        width={w}
        height={h}
        viewBox={`0 0 ${w} ${h}`}
        role="presentation"
      >
        <defs>
          {/* 1. The mask handles the Motion pathLength draw-in */}
          <mask id="dotted-reveal-mask">
            <motion.path
              d={d}
              fill="none"
              stroke="white"
              strokeWidth={8} // Slightly thicker than your visible stroke so dots aren't clipped
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeInOut' }}
            />
          </mask>
        </defs>

        {/* 2. The visible path handles the dots */}
        <motion.path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={4}
          strokeDasharray="0 14" // "0" + strokeLinecap="round" creates circular dots; "14" is the spacing
          strokeLinecap="round"
          strokeLinejoin="round"
          mask="url(#dotted-reveal-mask)"
        />
      </svg>

      <CardList
        cards={weeks}
        points={layout.points}
        cardWidth={layout.cardWidth}
      />
    </div>
  );
}
