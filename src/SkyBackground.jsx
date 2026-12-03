// SkyBackground.jsx
import { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SKY_FADE_S } from './skyGradients';

export default function SkyBackground({ background }) {
  const reduceMotion = useReducedMotion();
  const [layers, setLayers] = useState({ base: background, top: null });

  useEffect(() => {
    setLayers((prev) => {
      const current = prev.top ?? prev.base;
      if (background === current) return prev;
      return { base: current, top: background };
    });
  }, [background]);

  return (
    <div className="sky" aria-hidden="true">
      <div className="sky-layer" style={{ background: layers.base }} />
      {layers.top && (
        <motion.div
          key={layers.top}
          className="sky-layer"
          style={{ background: layers.top }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: reduceMotion ? 0 : SKY_FADE_S,
            ease: 'easeInOut',
          }}
          onAnimationComplete={() => setLayers({ base: layers.top, top: null })}
        />
      )}
    </div>
  );
}
