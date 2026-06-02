/**
 * Consistent page header: index number, kicker, big title, and a lead line.
 * Keeps every inner page visually aligned.
 */
export default function PageHeader({ index, kicker, title, lead }) {
  return (
    <header className="pagehead">
      {kicker && (
        <p className="pagehead__kicker" data-reveal>
          {kicker}
        </p>
      )}
      <div className="pagehead__row" data-reveal>
        {index && <span className="pagehead__index">{index}</span>}
        <h1 className="pagehead__title">{title}</h1>
      </div>
      {lead && (
        <p className="pagehead__lead" data-reveal>
          {lead}
        </p>
      )}
    </header>
  );
}
