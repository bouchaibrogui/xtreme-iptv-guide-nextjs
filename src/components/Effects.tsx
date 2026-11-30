'use client';

import { useEffect, useRef, useState } from 'react';

export default function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [n, setN] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done) {
        setDone(true);
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / 1400);
          setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [value, done]);
  return (
    <div ref={ref} className="text-center">
      <p className="font-display text-3xl font-bold sm:text-4xl">{n.toLocaleString()}{suffix}</p>
      <p className="mt-1 text-sm opacity-70">{label}</p>
    </div>
  );
}
