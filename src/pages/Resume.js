import { profile } from '../data';
import PageHeader from '../components/PageHeader';

export default function Resume() {
  return (
    <section className="section section--page">
      <PageHeader
        title="My resume."
        lead="Read my full resume right here. You can also open it in a new tab for a larger view."
      />

      <div className="resume__frame">
        <iframe
          src={`${profile.resumeHref}#view=FitH`}
          title="Aum Prajapati resume"
        />
      </div>

      <p className="section__more">
        <a
          className="textlink"
          href={profile.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open in a new tab →
        </a>
      </p>
    </section>
  );
}
