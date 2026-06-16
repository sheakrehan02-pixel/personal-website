import { useState, useEffect, useRef } from 'react';

// Throttle mouse position updates for better performance
export function useMousePosition() {
  const [mousePosition, setMousePosition] = useState<{ x: number | null; y: number | null }>({
    x: null,
    y: null,
  });
  
  const throttleRef = useRef<number | null>(null);
  const lastUpdateRef = useRef<number>(0);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      const now = Date.now();
      const throttleDelay = 16; // ~60fps (16ms per frame)
      
      if (now - lastUpdateRef.current >= throttleDelay) {
        setMousePosition({ x: e.clientX, y: e.clientY });
        lastUpdateRef.current = now;
      } else {
        // Use requestAnimationFrame for smooth updates within throttle window
        if (throttleRef.current === null) {
          throttleRef.current = window.requestAnimationFrame(() => {
            setMousePosition({ x: e.clientX, y: e.clientY });
            lastUpdateRef.current = Date.now();
            throttleRef.current = null;
          });
        }
      }
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      if (throttleRef.current !== null) {
        window.cancelAnimationFrame(throttleRef.current);
      }
    };
  }, []);

  return mousePosition;
}
