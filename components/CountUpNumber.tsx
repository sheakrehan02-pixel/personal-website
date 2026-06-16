'use client';

import { useEffect, useState, useRef } from 'react';
import { useInView } from 'framer-motion';

interface CountUpNumberProps {
  value: string;
  duration?: number;
  decimals?: number;
}

export default function CountUpNumber({ value, duration = 2, decimals = 0 }: CountUpNumberProps) {
  const [count, setCount] = useState(0);
  const [hasCounted, setHasCounted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // Parse the value to extract the number
  const targetValue = parseFloat(value.replace(/[^0-9.]/g, ''));

  useEffect(() => {
    if (!isInView || hasCounted) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1);

      // Easing function for smooth acceleration
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      const current = easeOutCubic * targetValue;
      
      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(targetValue);
        setHasCounted(true);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, targetValue, duration, hasCounted]);

  // Format the number based on original format
  const formattedValue = value.includes('.') 
    ? count.toFixed(decimals || (value.split('.')[1]?.length || 0))
    : Math.floor(count).toString();

  return <span ref={ref}>{formattedValue}</span>;
}
