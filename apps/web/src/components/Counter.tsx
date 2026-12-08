import { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../lib/motion';

/**
 * Animates between two exact engine values. The final frame always shows the exact `to`
 * value, and the accessible text is the final value from the start.
 */
export function Counter({ from, to, format, duration = 900 }: { from: number; to: number; format: (n: number) => string; duration?: number }) {
  const [v, setV] = useState(prefersReducedMotion() ? to : from);
  const raf = useRef(0);
  useEffect(() => {
    if (prefersReducedMotion() || from === to) { setV(to); return; }
    const start = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - start) / duration);
      const e = 1 - (1 - k) * (1 - k) * (1 - k);
      setV(k >= 1 ? to : Math.round(from + (to - from) * e));
      if (k < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [from, to, duration]);
  return (
    <>
      <span aria-hidden="true">{format(v)}</span>
      <span className="sr-only">{format(to)}</span>
    </>
  );
}
