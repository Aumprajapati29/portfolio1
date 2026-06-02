import { useState } from 'react';
import { profile } from '../data';
import PageHeader from '../components/PageHeader';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [sent, setSent] = useState(false);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(form.subject || `New enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section className="section section--page section--contact">
      <PageHeader
        title="Let’s build together."
        lead="Whether it is an internship, a project or just a quick chat about tech, I would love to hear from you."
      />

      <div className="contactgrid">
        <aside className="contactinfo">
          <div className="contactinfo__block">
            <span className="contactinfo__label">Email</span>
            <a className="contactinfo__value" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          {profile.phone && (
            <div className="contactinfo__block">
              <span className="contactinfo__label">Phone</span>
              <a className="contactinfo__value" href={`tel:${profile.phone.replace(/\s/g, '')}`}>
                {profile.phone}
              </a>
            </div>
          )}
          <div className="contactinfo__block">
            <span className="contactinfo__label">Location</span>
            <span className="contactinfo__value">{profile.location}</span>
          </div>
          <div className="contactinfo__block">
            <span className="contactinfo__label">Elsewhere</span>
            <div className="contactinfo__socials">
              {profile.socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              ))}
            </div>
          </div>
        </aside>

        <form className="form" onSubmit={onSubmit}>
          <div className="form__row">
            <label className="field">
              <span className="field__label">Name</span>
              <input
                className="field__input"
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Your name"
                required
              />
            </label>
            <label className="field">
              <span className="field__label">Email</span>
              <input
                className="field__input"
                type="email"
                name="email"
                value={form.email}
                onChange={update}
                placeholder="you@email.com"
                required
              />
            </label>
          </div>

          <label className="field">
            <span className="field__label">Message</span>
            <textarea
              className="field__input field__textarea"
              name="message"
              value={form.message}
              onChange={update}
              rows={6}
              placeholder="Tell me a bit about it…"
              required
            />
          </label>

          <button className="btn btn--solid form__submit" type="submit">
            Send message
          </button>

          {sent && (
            <p className="form__note">
              Thanks — your email app should have opened. If not, reach me at{' '}
              <a className="textlink" href={`mailto:${profile.email}`}>{profile.email}</a>.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
