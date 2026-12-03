// CardList.jsx
import Card from './Card';

export default function CardList({ cards, points, cardWidth, onSelect }) {
  // points arrive after the path has been measured
  if (points.length !== cards.length) return null;

  return (
    <ul className="card-list" style={{ '--card-w': `${cardWidth}px` }}>
      {cards.map((card, i) => (
        <li
          key={card.id}
          className="card-slot"
          style={{ left: points[i].x, top: points[i].y }}
        >
          <Card card={card} index={i} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  );
}
