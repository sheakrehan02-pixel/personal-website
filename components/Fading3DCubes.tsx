'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface Cube {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: [number, number, number];
  delay: number;
  duration: number;
}

export default function Fading3DCubes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const cubes = useRef<Cube[]>([]);

  useEffect(() => {
    const cubeCount = 20;
    cubes.current = Array.from({ length: cubeCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 40 + 20,
      rotation: [
        Math.random() * 360,
        Math.random() * 360,
        Math.random() * 360,
      ] as [number, number, number],
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
    }));
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      style={{ willChange: 'transform', contain: 'layout style paint' }}
    >
      {cubes.current.map((cube) => (
        <motion.div
          key={cube.id}
          className="absolute perspective-1000"
          style={{
            left: `${cube.x}%`,
            top: `${cube.y}%`,
            width: cube.size,
            height: cube.size,
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            contain: 'layout style paint',
            backfaceVisibility: 'hidden',
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.15, 0.15, 0],
            scale: [0, 1, 1, 0],
            rotateX: cube.rotation[0] + 360,
            rotateY: cube.rotation[1] + 360,
            rotateZ: cube.rotation[2] + 180,
            y: [0, -100, -200],
            x: [0, Math.random() * 50 - 25, Math.random() * 100 - 50],
          }}
          transition={{
            duration: cube.duration,
            delay: cube.delay,
            repeat: Infinity,
            ease: 'easeOut',
            opacity: {
              times: [0, 0.05, 0.95, 1],
            },
          }}
        >
          {/* 3D Cube */}
          <div
            className="relative w-full h-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Front face */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-dusty-rose/20 to-purple-gray/20 border border-dusty-rose/30 rounded-sm"
              style={{ transform: `translateZ(${cube.size / 2}px)` }}
            />
            {/* Back face */}
            <div
              className="absolute inset-0 bg-gradient-to-br from-purple-gray/20 to-dusty-rose/20 border border-purple-gray/30 rounded-sm"
              style={{ transform: `translateZ(-${cube.size / 2}px) rotateY(180deg)` }}
            />
            {/* Top face */}
            <div
              className="absolute inset-0 bg-gradient-to-b from-dusty-rose/15 to-transparent border border-dusty-rose/20 rounded-sm"
              style={{ transform: `rotateX(90deg) translateZ(${cube.size / 2}px)` }}
            />
            {/* Bottom face */}
            <div
              className="absolute inset-0 bg-gradient-to-t from-purple-gray/15 to-transparent border border-purple-gray/20 rounded-sm"
              style={{ transform: `rotateX(-90deg) translateZ(${cube.size / 2}px)` }}
            />
            {/* Right face */}
            <div
              className="absolute inset-0 bg-gradient-to-r from-dusty-rose/10 to-purple-gray/10 border border-dusty-rose/20 rounded-sm"
              style={{ transform: `rotateY(90deg) translateZ(${cube.size / 2}px)` }}
            />
            {/* Left face */}
            <div
              className="absolute inset-0 bg-gradient-to-l from-purple-gray/10 to-dusty-rose/10 border border-purple-gray/20 rounded-sm"
              style={{ transform: `rotateY(-90deg) translateZ(${cube.size / 2}px)` }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
}
