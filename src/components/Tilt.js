import { useRef } from 'react';

/**
 * Wraps content in a card that tilts in 3D toward the pointer on hover, with a
 * soft moving glare. Disabled (flat) on coarse-pointer / touch devices.
 */
export default function Tilt({ children, className = '', max = 9 }) {
  const ref = useRef(null);
  const fine =
    typeof window !== 'undefined' &&
    window.matchMedia('(pointer: fine)').matches;

  const onMove = (e) => {
    if (!fine) return;
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * max * 2;
    const ry = (px - 0.5) * max * 2;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
  };

  const onLeave = () => {
    if (!fine) return;
    ref.current.style.transform = '';
  };

  return (
    <div ref={ref} className={`tilt ${className}`} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
      <span className="tilt__glare" aria-hidden="true" />
    </div>
  );
}
