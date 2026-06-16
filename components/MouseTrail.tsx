'use client';

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

interface Point {
  x: number;
  y: number;
  id: number;
  timestamp: number;
}

export default function MouseTrail() {
  const [points, setPoints] = useState<Point[]>([]);

  useEffect(() => {
    let pointId = 0;
    const handleMouseMove = (e: MouseEvent) => {
      const newPoint = { x: e.clientX, y: e.clientY, id: pointId++, timestamp: Date.now() };
      setPoints((prev) => {
        const filtered = prev.filter((p) => Date.now() - p.timestamp < 500);
        return [...filtered, newPoint].slice(-30);
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9997]" style={{ willChange: 'transform', contain: 'layout style paint' }}>
      {points.map((point, index) => {
        const size = Math.max(2, 8 - index * 0.2);
        const opacity = Math.max(0, 0.8 - index * 0.03);
        
        return (
          <motion.div
            key={point.id}
            className="absolute rounded-full bg-gradient-radial from-dusty-rose to-purple-gray"
            style={{
              left: point.x,
              top: point.y,
              width: size,
              height: size,
              transform: 'translate(-50%, -50%) translateZ(0)',
              opacity,
              willChange: 'transform, opacity',
              contain: 'layout style paint',
            }}
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ 
              scale: 0, 
              opacity: 0,
            }}
            transition={{ 
              duration: 0.6,
              delay: index * 0.01,
              ease: 'easeOut'
            }}
          />
        );
      })}
      
      {/* Glow trail */}
      {points.slice(0, 5).map((point, index) => (
        <motion.div
          key={`glow-${point.id}`}
          className="absolute rounded-full bg-dusty-rose/20 blur-xl"
          style={{
            left: point.x,
            top: point.y,
            width: 40 - index * 5,
            height: 40 - index * 5,
            transform: 'translate(-50%, -50%)',
          }}
          initial={{ opacity: 0.3, scale: 1 }}
          animate={{ opacity: 0, scale: 2 }}
          transition={{ duration: 0.8, delay: index * 0.1 }}
        />
      ))}
    </div>
  );
}
