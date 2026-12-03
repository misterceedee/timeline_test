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
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.15 }}
      >
        <span className="card-week">{card.week}</span>
        <span className="card-term">{card.termShort}</span>
      </motion.button>
    </motion.div>
  );
}
