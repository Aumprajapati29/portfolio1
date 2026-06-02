import { useEffect, useRef } from 'react';

/** Tech tokens that float in the hero and shift with the pointer (parallax). */
const ICONS = [
  { label: 'Py', x: '10%', y: '26%', depth: 34, delay: 0 },
  { label: 'JS', x: '84%', y: '18%', depth: 54, delay: 1.1 },
  { label: '</>', x: '18%', y: '74%', depth: 42, delay: 0.5 },
  { label: '{ }', x: '76%', y: '72%', depth: 28, delay: 1.7 },
  { label: 'AI', x: '90%', y: '50%', depth: 62, delay: 0.9 },
  { label: '⚛', x: '6%', y: '52%', depth: 38, delay: 1.4 },
];

export default function FloatingIcons() {
  const ref = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const host = ref.current;

    const onMove = (e) => {
      const r = host.getBoundingClientRect();
      if (r.width === 0) return;
      const cx = (e.clientX - r.left) / r.width - 0.5;
      const cy = (e.clientY - r.top) / r.height - 0.5;
      host.querySelectorAll('.ficon').forEach((el) => {
        const depth = Number(el.dataset.depth);
        el.style.transform = `translate3d(${-cx * depth}px, ${-cy * depth}px, 0)`;
      });
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div ref={ref} className="ficons" aria-hidden="true">
      {ICONS.map((ic, i) => (
        <span
          key={i}
          className="ficon"
          data-depth={ic.depth}
          style={{ left: ic.x, top: ic.y }}
        >
          <span className="ficon__inner" style={{ animationDelay: `${ic.delay}s` }}>
            {ic.label}
          </span>
        </span>
      ))}
    </div>
  );
}
