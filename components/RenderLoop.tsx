'use client';

import { useEffect, useRef } from 'react';

export default function RenderLoop({ name }: { name: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current!;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;

    function sync() {
      if (!visible || document.hidden || motion.matches) {
        video.pause();
        return;
      }
      // Leave the still frame in place until this render is actually on screen.
      if (!video.hasAttribute('src')) video.src = `/space/${name}.mp4`;
      video.play().catch(() => { /* Autoplay can be disabled in low power mode. */ });
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(video);
    motion.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      video.pause();
    };
  }, [name]);

  return (
    <video key={name} ref={ref} className="render-loop" aria-hidden="true"
      muted loop playsInline preload="none" poster={`/space/${name}.webp`} />
  );
}
