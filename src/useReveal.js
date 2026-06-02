import { useEffect } from 'react';

/* Elements that fade/slide in when scrolled into view. */
const SELECTOR = [
  '.hero__eyebrow',
  '.hero__title',
  '.hero__typeline',
  '.hero__tagline',
  '.hero__actions',
  '.hero__status',
  '.hero__visual',
  '.pagehead__row',
  '.pagehead__lead',
  '.section__head',
  '.section__more',
  '.aboutHero__content',
  '.factstrip',
  '.contactinfo',
  '.form',
  '.work__item',
  '.reveal-item',
  '.timeline__item',
  '.skills__col',
  '.cert-cell',
]
  .map((s) => `main ${s}`)
  .join(', ');

/**
 * Scroll-triggered reveal. Re-scans whenever `dep` changes (e.g. the route),
 * adding `is-visible` to elements as they enter the viewport.
 */
export default function useReveal(dep) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(SELECTOR));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );

    els.forEach((el) => io.observe(el));
    // Safety net: never leave anything stuck hidden.
    const fallback = setTimeout(
      () => els.forEach((el) => el.classList.add('is-visible')),
      2600
    );

    return () => {
      io.disconnect();
      clearTimeout(fallback);
    };
  }, [dep]);
}
