'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

interface Element {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
  duration: number;
  delay: number;
}

export default function Floating3DElements() {
  const elements = useMemo<Element[]>(() => {
    return Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 40 + 20,
      rotation: Math.random() * 360,
      duration: Math.random() * 20 + 15,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" style={{ willChange: 'transform', contain: 'layout style paint' }}>
      {elements.map((element) => (
        <motion.div
          key={element.id}
          className="absolute"
          style={{
            left: `${element.x}%`,
            top: `${element.y}%`,
            width: element.size,
            height: element.size,
            transformStyle: 'preserve-3d',
            perspective: '1000px',
            opacity: 0.15,
            willChange: 'transform',
            transform: 'translateZ(0)',
            contain: 'layout style paint',
            backfaceVisibility: 'hidden',
          }}
          animate={{
            rotateY: [0, 360],
            rotateX: [0, 180, 360],
            y: [0, -50, 0],
            x: [0, Math.random() * 30 - 15, 0],
          }}
          transition={{
            rotateY: {
              duration: element.duration,
              repeat: Infinity,
              ease: 'linear',
            },
            rotateX: {
              duration: element.duration * 1.5,
              repeat: Infinity,
              ease: 'linear',
            },
            y: {
              duration: element.duration * 0.8,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            x: {
              duration: element.duration * 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        >
          <div
            className="w-full h-full border border-dusty-rose/30 rounded-lg"
            style={{
              background: 'linear-gradient(135deg, rgba(199, 167, 167, 0.1) 0%, rgba(110, 106, 122, 0.1) 100%)',
              transform: `rotateZ(${element.rotation}deg)`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}
