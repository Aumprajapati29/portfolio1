import { Link } from 'react-router-dom';
import { profile } from '../data';

/**
 * Shared closing call-to-action band. Used at the bottom of every page so the
 * site feels consistent and always offers a next step.
 */
export default function CTA({ kicker = 'Next', title, text, primary }) {
  return (
    <section className="cta" data-reveal>
      <p className="cta__kicker">{kicker}</p>
      <h2 className="cta__title">{title}</h2>
      {text && <p className="cta__text">{text}</p>}
      <div className="cta__actions">
        {primary && (
          <Link className="btn btn--solid" to={primary.to}>
            {primary.label}
          </Link>
        )}
        <a className="btn btn--ghost" href={`mailto:${profile.email}`}>
          Email me
        </a>
      </div>
    </section>
  );
}
