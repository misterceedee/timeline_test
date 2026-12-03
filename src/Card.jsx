// Card.jsx
import { motion } from 'motion/react';

export default function Card({ card, index, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.4 + index * 0.05, duration: 0.4 }}
    >
      <motion.button
        type="button"
        className="card"
        data-tone={card.tone}
        aria-label={`${card.term}, week ${card.week}`}
        onClick={() => onSelect?.(card)}
        whileHover={{ scale: 1.5, zIndex: 1 }}
        transition={{ type: 'spring', stiffness: 400, damping: 10 }}
      >
        <div className="card-wrapper">
          <div className="card-wrapper-upper">
            <p className="card-week">{card.week}</p>
            <p className="card-term">{card.termShort}</p>
          </div>
          <div className="card-wrapper-lower">
            <p className="card-focus">{card.focus}</p>
          </div>
        </div>
      </motion.button>
    </motion.div>
  );
}
