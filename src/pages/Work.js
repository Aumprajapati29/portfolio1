import { projects } from '../data';
import PageHeader from '../components/PageHeader';
import Tilt from '../components/Tilt';

export default function Work() {
  return (
    <section className="section section--page">
      <PageHeader
        title="Things I have built and shipped."
        lead="Internships, training, leadership and community. This is the hands on experience that is shaping me into a thoughtful early career engineer."
      />

      <div className="projectgrid">
        {projects.map((p, i) => (
          <div className="reveal-item" key={p.title}>
          <Tilt className="projectcard">
            <div className="projectcard__top">
              <span className="projectcard__num">{String(i + 1).padStart(2, '0')}</span>
              <span className="projectcard__year">{p.year}</span>
            </div>
            <h2 className="projectcard__title">{p.title}</h2>
            <p className="projectcard__type">{p.type}</p>
            <p className="projectcard__text">{p.blurb}</p>

            {p.highlight && (
              <p className="projectcard__impact">
                <span className="projectcard__impactLabel">Highlight</span>
                {p.highlight}
              </p>
            )}

            <ul className="projectcard__tags">
              {p.tags.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>

            {p.href && p.href !== '#' && (
              <a
                className="projectcard__link textlink"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {p.linkLabel || 'View project →'}
              </a>
            )}
          </Tilt>
          </div>
        ))}
      </div>
    </section>
  );
}
