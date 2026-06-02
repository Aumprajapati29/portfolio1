import { Link } from 'react-router-dom';
import { profile, projects } from '../data';
import Particles from '../components/Particles';
import HeroScene from '../components/HeroScene';
import Typewriter from '../components/Typewriter';

const ROLES = [
  'Fullstack Developer',
  'Python Developer',
  'AI / ML Enthusiast',
  'Problem Solver',
];

export default function Home() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* Dark, animated hero */}
      <section className="hero hero--dark">
        <Particles />

        <div className="hero__inner">
          <div className="hero__intro">
            <p className="hero__eyebrow">
              {profile.role} · {profile.location}
            </p>
            <h1 className="hero__title">
              <span>Hi, I’m Aum</span>
            </h1>
            <p className="hero__typeline">
              I’m a <Typewriter words={ROLES} className="hero__type" />
            </p>
            <p className="hero__tagline">{profile.tagline}</p>
            <div className="hero__actions">
              <Link className="btn btn--solid" to="/work">
                View my work
              </Link>
              <Link className="btn btn--ghost" to="/resume">
                View resume
              </Link>
            </div>
            <p className="hero__status">
              <span className="hero__statusDot" />
              {profile.available}
            </p>
          </div>

          <div className="hero__visual">
            <HeroScene />
          </div>
        </div>

        <span className="hero__scroll" aria-hidden="true">
          scroll
        </span>
      </section>

      {/* Selected work (light) */}
      <section className="section">
        <div className="section__head">
          <h2 className="section__title">Selected work</h2>
        </div>
        <ul className="work">
          {featured.map((p) => (
            <li key={p.title} className="work__item">
              <Link className="work__link" to="/work">
                <span className="work__year">{p.year}</span>
                <span className="work__main">
                  <span className="work__title">{p.title}</span>
                  <span className="work__blurb">{p.blurb}</span>
                </span>
                <span className="work__type">{p.type}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="section__more">
          <Link to="/work" className="textlink">
            See all experience →
          </Link>
        </p>
      </section>
    </>
  );
}
