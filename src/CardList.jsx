// CardList.jsx
import Card from './Card';

export default function CardList({ cards, points, cardSize, onSelect }) {
  if (points.length !== cards.length) return null;

  return (
    <ul
      className="card-list"
      style={{ '--card-w': `${cardSize.w}px`, '--card-h': `${cardSize.h}px` }}
    >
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
