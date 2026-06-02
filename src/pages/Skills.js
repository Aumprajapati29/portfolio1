import { skills } from '../data';
import PageHeader from '../components/PageHeader';
import Certs from '../components/Certs';

export default function Skills() {
  return (
    <section className="section section--page">
      <PageHeader
        title="Tech stack and toolkit."
        lead="The languages, tools and practices I build with. I am strongest in Python and problem solving and I am leveling up quickly in Machine Learning and AI."
      />

      <div className="skills">
        {skills.map((s) => (
          <div key={s.group} className="skills__col">
            <h3 className="skills__group">{s.group}</h3>
            <ul className="skills__list">
              {s.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="block">
        <div className="section__head">
          <h2 className="section__title">Certifications</h2>
        </div>
        <Certs />
      </div>
    </section>
  );
}
