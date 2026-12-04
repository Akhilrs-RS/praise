export default function GlassCardGrid({ cards }) {
  return (
    <div className="why mt-[28px]">
      {cards.map((card) => (
        <div key={card.title} className="rv glass">
          <h3>{card.title}</h3>
          <p>{card.body ?? card.description}</p>
        </div>
      ))}
    </div>
  );
}
