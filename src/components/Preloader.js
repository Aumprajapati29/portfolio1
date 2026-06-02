import { useEffect, useState } from 'react';
import Mascot from './Mascot';
import Butterfly from './Butterfly';

/**
 * Friendly loading screen: an animated character bobs and dribbles a ball while
 * sliding left -> right along a bold ground line, says "Hello!", and a counter
 * fills before the whole screen slides up to reveal the site.
 */
export default function Preloader() {
  const [pct, setPct] = useState(0);
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const tick = setInterval(() => {
      setPct((p) => (p >= 100 ? 100 : Math.min(100, p + 1)));
    }, 48);
    return () => {
      clearInterval(tick);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (pct < 100) return;
    const slide = setTimeout(() => setFading(true), 350);
    const remove = setTimeout(() => {
      setHidden(true);
      document.body.style.overflow = '';
    }, 1250);
    return () => {
      clearTimeout(slide);
      clearTimeout(remove);
    };
  }, [pct]);

  if (hidden) return null;

  const particles = [
    { left: '8%', size: 7, delay: '0s', dur: '6.5s' },
    { left: '18%', size: 4, delay: '1.4s', dur: '5.2s' },
    { left: '28%', size: 9, delay: '0.6s', dur: '7.4s' },
    { left: '40%', size: 5, delay: '2.2s', dur: '6s' },
    { left: '52%', size: 6, delay: '0.2s', dur: '5.6s' },
    { left: '63%', size: 4, delay: '1.8s', dur: '7s' },
    { left: '72%', size: 8, delay: '0.9s', dur: '6.2s' },
    { left: '84%', size: 5, delay: '2.6s', dur: '5.4s' },
    { left: '92%', size: 7, delay: '1.1s', dur: '6.8s' },
  ];

  return (
    <div
      className={`loader ${fading ? 'loader--out' : ''}`}
      role="status"
      aria-live="polite"
    >
      <div className="loader__bg" aria-hidden="true">
        <span className="loader__blob loader__blob--1" />
        <span className="loader__blob loader__blob--2" />
        <span className="loader__blob loader__blob--3" />
      </div>
      <div className="loader__particles" aria-hidden="true">
        {particles.map((p, i) => (
          <span
            key={i}
            className="loader__particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDelay: p.delay,
              animationDuration: p.dur,
            }}
          />
        ))}
      </div>
      <div className="loader__inner">
        <div className="loader__stage">
          <Butterfly className="loader__bfly loader__bfly--1" gid="bf1" />
          <Butterfly className="loader__bfly loader__bfly--2" gid="bf2" />
          <Mascot />
          <div className="loader__ground" aria-hidden="true" />
        </div>
        <p className="loader__hi">
          Hello! <span className="loader__wave" aria-hidden="true">👋</span>
        </p>
        <p className="loader__name">I'm Aum Prajapati</p>
        <p className="loader__role">Computer Science · Python · AI / ML</p>
        <div className="loader__bar" aria-hidden="true">
          <span className="loader__barfill" style={{ width: `${pct}%` }} />
        </div>
        <p className="loader__pct">{pct}%</p>
      </div>
    </div>
  );
}
