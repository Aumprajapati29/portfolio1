import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="section section--page notfound">
      <p className="hero__eyebrow">Error 404</p>
      <h1 className="hero__title">
        <span className="hero__title--accent">Page not found.</span>
      </h1>
      <p className="hero__tagline">This page doesn’t exist. Let’s get you back.</p>
      <div className="hero__actions">
        <Link className="btn btn--solid" to="/">
          Back home
        </Link>
      </div>
    </section>
  );
}
