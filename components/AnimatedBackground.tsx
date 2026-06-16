'use client';

import { motion } from 'framer-motion';
import { useMemo } from 'react';

export default function AnimatedBackground() {
  
  // Floating particles - memoized (reduced for performance)
  const particles = useMemo(() => {
    return Array.from({ length: 12 }, (_, i) => {
      const rand = () => Math.random();
      return {
        id: i,
        x: rand() * 100,
        y: rand() * 100,
        size: rand() * 5 + 2,
        duration: rand() * 20 + 15,
        delay: rand() * 5,
        color: rand() > 0.5 ? '199, 167, 167' : '110, 106, 122',
        opacity: 0.4 + rand() * 0.4,
        xOffset: (rand() - 0.5) * 80,
        glowSize: rand() * 10 + 5,
      };
    });
  }, []);

  // Floating geometric shapes - memoized (reduced for performance)
  const shapes = useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => {
      const rand = () => Math.random();
      return {
        id: i,
        x: rand() * 100,
        y: rand() * 100,
        size: rand() * 120 + 50,
        rotation: rand() * 360,
        duration: rand() * 25 + 20,
        delay: rand() * 5,
        xOffset: (rand() - 0.5) * 100,
        shape: i % 3 === 0 ? 'square' : i % 3 === 1 ? 'circle' : 'triangle',
      };
    });
  }, []);

  // Wave layers - memoized (reduced for performance)
  const waves = useMemo(() => {
    return Array.from({ length: 4 }, (_, i) => ({
      id: i,
      amplitude: 40 + i * 15,
      frequency: 0.02 + i * 0.015,
      speed: 0.5 + i * 0.3,
      opacity: 0.08 - i * 0.01,
    }));
  }, []);

  // Energy pulses (reduced for performance)
  const energyPulses = useMemo(() => {
    return Array.from({ length: 3 }, (_, i) => ({
      id: i,
      x: (i + 1) * 20,
      y: (i % 2 === 0 ? 20 : 80),
      delay: i * 2,
      duration: 8 + i,
    }));
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none" style={{ willChange: 'transform', contain: 'layout style paint' }}>
      {/* Enhanced gradient mesh background - static to prevent flashing */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(circle at 30% 40%, rgba(199, 167, 167, 0.12) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(110, 106, 122, 0.12) 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, rgba(199, 167, 167, 0.05) 0%, transparent 70%)
            `,
          }}
          animate={{
            opacity: [0.7, 1, 0.7],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Energy pulse effects */}
        {energyPulses.map((pulse) => (
          <motion.div
            key={pulse.id}
            className="absolute rounded-full"
            style={{
              left: `${pulse.x}%`,
              top: `${pulse.y}%`,
              width: '300px',
              height: '300px',
              background: 'radial-gradient(circle, rgba(199, 167, 167, 0.2) 0%, transparent 70%)',
              filter: 'blur(40px)',
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            contain: 'layout style paint',
            }}
            animate={{
              scale: [0, 3, 0],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: pulse.duration,
              delay: pulse.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Enhanced animated wave layers - optimized with GPU acceleration */}
      <svg className="absolute inset-0 w-full h-full opacity-40" style={{ willChange: 'transform', contain: 'layout style paint' }}>
        {waves.map((wave) => {
          const points = Array.from({ length: 50 }, (_, i) => { // Reduced from 100 to 50 for performance
            const x = (i / 50) * 100;
            const y = 50 + Math.sin(i * wave.frequency) * (wave.amplitude / 10);
            return `${x},${y}`;
          }).join(' ');
          
          const points2 = Array.from({ length: 50 }, (_, i) => { // Reduced from 100 to 50 for performance
            const x = (i / 50) * 100;
            const y = 50 + Math.sin(i * wave.frequency + Math.PI) * (wave.amplitude / 10);
            return `${x},${y}`;
          }).join(' ');
          
          return (
            <motion.path
              key={wave.id}
              d={`M0,50 ${points} L100,100 L0,100 Z`}
              fill={`rgba(${wave.id % 2 === 0 ? '199, 167, 167' : '110, 106, 122'}, ${wave.opacity})`}
              style={{
                willChange: 'transform',
                transform: 'translateZ(0)',
              }}
              animate={{
                d: [
                  `M0,50 ${points} L100,100 L0,100 Z`,
                  `M0,50 ${points2} L100,100 L0,100 Z`,
                ],
              }}
              transition={{
                duration: 10 + wave.id * 2,
                repeat: Infinity,
                ease: 'linear',
              }}
              preserveAspectRatio="none"
            />
          );
        })}
      </svg>

      {/* Enhanced floating particles with glow trails - GPU optimized */}
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
            background: `radial-gradient(circle, rgba(${particle.color}, ${particle.opacity * 0.3}) 0%, transparent 70%)`,
            boxShadow: `0 0 ${particle.glowSize}px rgba(${particle.color}, 0.3), 0 0 ${particle.glowSize * 2}px rgba(${particle.color}, 0.15)`,
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            contain: 'layout style paint',
          }}
          animate={{
            y: [0, -150, 0],
            x: [0, particle.xOffset, 0],
            opacity: [0, 1, 0.8, 0],
            scale: [0, 1.5, 1, 0],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Enhanced floating geometric shapes with 3D rotation - GPU optimized */}
      {shapes.map((shape) => (
        <motion.div
          key={shape.id}
          className={`absolute border-2 ${
            shape.shape === 'square' ? 'rounded-lg' : 
            shape.shape === 'circle' ? 'rounded-full' : 
            'rounded-sm'
          }`}
          style={{
            left: `${shape.x}%`,
            top: `${shape.y}%`,
            width: shape.size,
            height: shape.size,
            borderColor: `rgba(${shape.id % 2 === 0 ? '199, 167, 167' : '110, 106, 122'}, 0.2)`,
            background: `linear-gradient(135deg, rgba(${shape.id % 2 === 0 ? '199, 167, 167' : '110, 106, 122'}, 0.08) 0%, transparent 100%)`,
            transform: `translateZ(0) rotateZ(${shape.rotation}deg)`,
            transformStyle: 'preserve-3d',
            willChange: 'transform, opacity',
            contain: 'layout style paint',
            backfaceVisibility: 'hidden',
          }}
          animate={{
            rotateY: [0, 360],
            rotateX: [0, 180, 360],
            y: [0, -120, 0],
            x: [0, shape.xOffset, 0],
            opacity: [0.1, 0.4, 0.1],
            scale: [1, 1.2, 1],
          }}
          transition={{
            rotateY: {
              duration: shape.duration,
              repeat: Infinity,
              ease: 'linear',
            },
            rotateX: {
              duration: shape.duration * 1.5,
              repeat: Infinity,
              ease: 'linear',
            },
            y: {
              duration: shape.duration * 0.8,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            x: {
              duration: shape.duration * 1.2,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            opacity: {
              duration: shape.duration * 0.6,
              repeat: Infinity,
              ease: 'easeInOut',
            },
            scale: {
              duration: shape.duration * 0.7,
              repeat: Infinity,
              ease: 'easeInOut',
            },
          }}
        />
      ))}

      {/* Enhanced light rays */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(${i * 45}deg, transparent 0%, rgba(199, 167, 167, 0.05) 50%, transparent 100%)`,
            filter: 'blur(40px)',
          }}
          animate={{
            opacity: [0, 0.8, 0],
            x: ['-100%', '100%'],
          }}
          transition={{
            duration: 12 + i * 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 2.5,
          }}
        />
      ))}

      {/* Depth fog layers */}
      {Array.from({ length: 3 }).map((_, i) => (
        <motion.div
          key={`fog-${i}`}
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse at ${30 + i * 20}% ${40 + i * 10}%, rgba(199, 167, 167, ${0.05 - i * 0.01}) 0%, transparent 60%)`,
            filter: 'blur(80px)',
            willChange: 'transform, opacity',
            transform: 'translateZ(0)',
            contain: 'layout style paint',
          }}
          animate={{
            x: [0, (i % 2 === 0 ? 1 : -1) * 100],
            y: [0, (i % 3 === 0 ? 1 : -1) * 80],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 3,
          }}
        />
      ))}
    </div>
  );
}
