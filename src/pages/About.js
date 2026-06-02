import { Link } from 'react-router-dom';
import { about, certifications } from '../data';
import Certs from '../components/Certs';
import aumPhoto from '../assets/aum-speaking.jpg';

export default function About() {
  return (
    <section className="section section--page">
      <div className="aboutHero">
        <div className="aboutHero__content">
          <h1 className="pagehead__title aboutHero__title">
            Turning curiosity into code.
          </h1>
          <p className="about__lead">{about.intro}</p>
          {about.body.map((para, i) => (
            <p key={i} className="about__body">
              {para}
            </p>
          ))}
        </div>

        <div className="aboutHero__media feature__media">
          <img src={aumPhoto} alt="Aum Prajapati" loading="lazy" />
        </div>
      </div>

      <ul className="factstrip">
        {about.facts.map((f) => (
          <li key={f.k}>
            <span className="factstrip__val">{f.v}</span>
            <span className="factstrip__key">{f.k}</span>
          </li>
        ))}
      </ul>

      <div className="block">
        <div className="section__head">
          <h2 className="section__title">Experience</h2>
        </div>
        <ul className="timeline__list">
          {about.timeline.map((t) => (
            <li key={t.year} className="timeline__item">
              <span className="timeline__year">{t.year}</span>
              <span className="timeline__body">
                <span className="timeline__role">{t.role}</span>
                <span className="timeline__detail">{t.detail}</span>
              </span>
              <span className="timeline__place">{t.place}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="block">
        <div className="section__head">
          <h2 className="section__title">Certifications</h2>
        </div>
        <Certs limit={4} />
        <p className="section__more">
          <Link to="/skills" className="textlink">
            View all {certifications.length} certifications →
          </Link>
        </p>
      </div>
    </section>
  );
}
