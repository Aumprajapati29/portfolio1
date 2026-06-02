import { useEffect, useRef } from 'react';

/**
 * Glowing custom cursor: a small dot that tracks the pointer exactly and a
 * larger ring that follows with smooth easing. The ring grows over
 * interactive elements. Only enabled on devices with a precise pointer.
 */
export default function Cursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    document.body.classList.add('has-cursor');

    const dot = dotRef.current;
    const ring = ringRef.current;
    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf;

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%, -50%)`;
      const t = e.target;
      const interactive =
        t.closest &&
        t.closest('a, button, input, textarea, .tilt, .skills__list li, .cert');
      ring.classList.toggle('cursor__ring--active', !!interactive);
    };

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };

    const down = () => ring.classList.add('cursor__ring--down');
    const up = () => ring.classList.remove('cursor__ring--down');
    const hide = () => {
      dot.style.opacity = '0';
      ring.style.opacity = '0';
    };
    const show = () => {
      dot.style.opacity = '';
      ring.style.opacity = '';
    };

    window.addEventListener('mousemove', move);
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    document.addEventListener('mouseleave', hide);
    document.addEventListener('mouseenter', show);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
      document.removeEventListener('mouseleave', hide);
      document.removeEventListener('mouseenter', show);
      document.body.classList.remove('has-cursor');
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor__ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor__dot" aria-hidden="true" />
    </>
  );
}
