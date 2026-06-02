import { certifications } from '../data';
import Tilt from './Tilt';

/** Initials fallback for certificates that have no preview image. */
function initials(org = '') {
  return org
    .replace(/[^a-zA-Z ]/g, '')
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('');
}

/**
 * Certifications grid — each card tilts in 3D on hover and shows the title and
 * issuer/year, then a preview image of the actual certificate.
 */
export default function Certs({ limit }) {
  const list = limit ? certifications.slice(0, limit) : certifications;
  return (
    <ul className="certs">
      {list.map((c) => {
        const img = c.file ? `/${c.file.replace(/\.pdf$/i, '.jpg')}` : null;
        return (
          <li className="cert-cell" key={c.name}>
            <Tilt className="cert" max={7}>
              <div className="cert__info">
                <h3 className="cert__name">{c.name}</h3>
                <p className="cert__meta">
                  {c.org} · {c.year}
                </p>
              </div>
              <div className="cert__preview">
                {img ? (
                  <img src={img} alt={`${c.name} certificate`} loading="lazy" />
                ) : (
                  <div className="cert__placeholder" aria-hidden="true">
                    <span>{initials(c.org)}</span>
                  </div>
                )}
              </div>
            </Tilt>
          </li>
        );
      })}
    </ul>
  );
}
