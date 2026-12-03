import { useRef, useMemo, useState, useLayoutEffect } from 'react';
import { motion } from 'motion/react';
import { useWindowSize } from './useWindowSize';
import { SRC_W, SRC_H, SRC_D, transformPath } from './pathData';
import CardList from './CardList';
import weeks from './data/weeks.json';

const PAD = 12;
const PORTRAIT_SCREENS = 3; // portrait stage = 3 x viewport height (300vh)
const EDGE = 8;

export default function CardPath() {
  const { w, h } = useWindowSize();
  const pathRef = useRef(null);
  const [layout, setLayout] = useState({
    points: [],
    cardSize: { w: 0, h: 0 },
  });

  const portrait = w < h;
  const stageH = portrait ? h * PORTRAIT_SCREENS : h;

  const d = useMemo(() => {
    return portrait
      ? transformPath(SRC_D, {
          rotate: true,
          sx: w / SRC_H,
          sy: (stageH - PAD * 2) / SRC_W,
          oy: PAD,
        })
      : transformPath(SRC_D, {
          sx: (w - PAD * 2) / SRC_W,
          sy: stageH / SRC_H,
          ox: PAD,
        });
  }, [w, stageH, portrait]);

  useLayoutEffect(() => {
    const path = pathRef.current;
    if (!path) return;

    const length = path.getTotalLength();
    const spacing = length / weeks.length;

    const points = weeks.map((_, i) => {
      const { x, y } = path.getPointAtLength(spacing * (i + 0.5));
      return { x, y };
    });

    // Card shape: 5:7, tall on desktop, wide in portrait.
    const short = Math.min(spacing * 0.6, 120);
    const long = short * 1.4;
    const base = portrait ? { w: long, h: short } : { w: short, h: long };

    // Shrink to fit if the widest or tallest part of the path would push a
    // card past the screen edge.
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const roomW = 2 * Math.min(Math.min(...xs), w - Math.max(...xs)) - EDGE * 2;
    const roomH =
      2 * Math.min(Math.min(...ys), stageH - Math.max(...ys)) - EDGE * 2;
    const fit = Math.min(1, roomW / base.w, roomH / base.h);

    setLayout({ points, cardSize: { w: base.w * fit, h: base.h * fit } });
  }, [d, portrait, w, stageH]);

  return (
    <div className="path-stage" style={{ height: stageH }}>
      <svg
        className="path-svg"
        width={w}
        height={stageH}
        viewBox={`0 0 ${w} ${stageH}`}
        role="presentation"
      >
        <motion.path
          ref={pathRef}
          d={d}
          fill="none"
          stroke="currentColor"
          strokeWidth={5}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          filter="blur(50px)"
        />
      </svg>

      <CardList
        cards={weeks}
        points={layout.points}
        cardSize={layout.cardSize}
      />
    </div>
  );
}
