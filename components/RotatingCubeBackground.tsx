'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';

interface Cube {
  id: number;
  size: number;
  x: number;
  y: number;
  durationX: number;
  durationY: number;
  durationZ: number;
  delay: number;
  offsetX: number;
  offsetY: number;
}

export default function RotatingCubeBackground() {
  const cubes = useMemo<Cube[]>(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      size: 40 + Math.random() * 60,
      x: Math.random() * 100,
      y: Math.random() * 100,
      durationX: 25 + Math.random() * 20,
      durationY: 30 + Math.random() * 25,
      durationZ: 20 + Math.random() * 15,
      delay: Math.random() * 5,
      offsetX: (Math.random() - 0.5) * 100,
      offsetY: (Math.random() - 0.5) * 100,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {cubes.map((cube) => (
        <motion.div
          key={cube.id}
          className="absolute"
          style={{
            left: `${cube.x}%`,
            top: `${cube.y}%`,
            width: `${cube.size}px`,
            height: `${cube.size}px`,
            transformStyle: 'preserve-3d',
            perspective: '1000px',
            opacity: 0.04,
          }}
          animate={{
            rotateX: [0, 360, 720],
            rotateY: [0, 360, 720],
            rotateZ: [0, 180, 360],
            x: [0, cube.offsetX, 0],
            y: [0, cube.offsetY, 0],
          }}
          transition={{
            rotateX: {
              duration: cube.durationX,
              repeat: Infinity,
              ease: 'linear',
              delay: cube.delay,
            },
            rotateY: {
              duration: cube.durationY,
              repeat: Infinity,
              ease: 'linear',
              delay: cube.delay * 0.7,
            },
            rotateZ: {
              duration: cube.durationZ,
              repeat: Infinity,
              ease: 'linear',
              delay: cube.delay * 0.5,
            },
            x: {
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: cube.delay,
            },
            y: {
              duration: 18 + Math.random() * 12,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: cube.delay * 0.8,
            },
          }}
        >
          <div style={{ transformStyle: 'preserve-3d', width: '100%', height: '100%' }}>
            {/* Front face */}
            <div
              className="absolute inset-0 border border-dusty-rose/30"
              style={{
                background: 'rgba(199, 167, 167, 0.08)',
                transform: `translateZ(${cube.size / 2}px)`,
                backfaceVisibility: 'hidden',
              }}
            />
            {/* Back face */}
            <div
              className="absolute inset-0 border border-dusty-rose/30"
              style={{
                background: 'rgba(199, 167, 167, 0.08)',
                transform: `translateZ(-${cube.size / 2}px) rotateY(180deg)`,
                backfaceVisibility: 'hidden',
              }}
            />
            {/* Top face */}
            <div
              className="absolute inset-0 border border-purple-gray/30"
              style={{
                background: 'rgba(110, 106, 122, 0.06)',
                transform: `rotateX(90deg) translateZ(${cube.size / 2}px)`,
                backfaceVisibility: 'hidden',
              }}
            />
            {/* Bottom face */}
            <div
              className="absolute inset-0 border border-purple-gray/30"
              style={{
                background: 'rgba(110, 106, 122, 0.06)',
                transform: `rotateX(-90deg) translateZ(${cube.size / 2}px)`,
                backfaceVisibility: 'hidden',
              }}
            />
            {/* Right face */}
            <div
              className="absolute inset-0 border border-dusty-rose/25"
              style={{
                background: 'rgba(199, 167, 167, 0.05)',
                transform: `rotateY(90deg) translateZ(${cube.size / 2}px)`,
                backfaceVisibility: 'hidden',
              }}
            />
            {/* Left face */}
            <div
              className="absolute inset-0 border border-dusty-rose/25"
              style={{
                background: 'rgba(199, 167, 167, 0.05)',
                transform: `rotateY(-90deg) translateZ(${cube.size / 2}px)`,
                backfaceVisibility: 'hidden',
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
