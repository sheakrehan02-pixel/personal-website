'use client';

import { useEffect, useRef, useState } from 'react';
import { stats } from '@/lib/portfolio';
import RenderLoop from './RenderLoop';

export default function Academics() {
  const metrics = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) return;

    let frame: number;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function update(now: number) {
        const t = Math.min(1, Math.max(0, now - start) / 1200);
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    }, { threshold: 0.3 });

    function finish() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      setProgress(1);
    }
    observer.observe(metrics.current!);
    motion.addEventListener('change', finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener('change', finish);
    };
  }, []);

  return (
    <div className="school">
      <h3>Centennial High School <small className="mono">Frisco ISD · Frisco, Texas</small></h3>
      <dl ref={metrics}>
        {stats.map(({ label, value, unit, animation }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <RenderLoop name={animation} />
              <span className="sr-only">{value} {unit}</span>
              <span aria-hidden="true">
                {progress === 1 ? value : (Number(value) * progress).toFixed(value.split('.')[1]?.length ?? 0)}
                <em> {unit}</em>
              </span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
