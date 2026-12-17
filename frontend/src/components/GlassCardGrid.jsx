export default function GlassCardGrid({ cards }) {
  return (
    <div className="why mt-[24px]">
      {cards.map((card, idx) => (
        <div
          key={card.title}
          className="panel"
          data-animate="card"
          style={{ '--stagger': idx % 3 }}
        >
          <h3>{card.title}</h3>
          <p>{card.body ?? card.description}</p>
        </div>
      ))}
    </div>
  );
}
