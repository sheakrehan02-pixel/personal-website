'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface EntryOverlayProps {
  onEnter: () => void;
}

export default function EntryOverlay({ onEnter }: EntryOverlayProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [cubeState, setCubeState] = useState<'spinning' | 'revealing' | 'exiting'>('spinning');
  const name = 'REHAN SHEAK';
  const letters = name.split('');

  // Memoize background particles - increased for more density
  const backgroundParticles = useMemo(() => {
    return Array.from({ length: 50 }, (_, i) => {
      const rand = () => Math.random();
      return {
        id: i,
        width: rand() * 150 + 50,
        height: rand() * 150 + 50,
        left: rand() * 100,
        top: rand() * 100,
        color: rand() > 0.5 ? '199, 167, 167' : '110, 106, 122',
        opacity: 0.15 + rand() * 0.25,
        duration: 4 + rand() * 3,
        delay: rand() * 3,
        xOffset: rand() * 150 - 75,
        yOffset: rand() * 150 - 75,
      };
    });
  }, []);

  // Energy orbs for dramatic effect
  const energyOrbs = useMemo(() => {
    return Array.from({ length: 8 }, (_, i) => ({
      id: i,
      size: 200 + i * 80,
      delay: i * 0.3,
      duration: 3 + i * 0.5,
    }));
  }, []);

  useEffect(() => {
    // Start spinning cube
    const timer1 = setTimeout(() => {
      setCubeState('revealing');
    }, 2500);

    const timer2 = setTimeout(() => {
      setCubeState('exiting');
    }, 4500);

    const timer3 = setTimeout(() => {
      setIsVisible(false);
      onEnter();
    }, 6000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onEnter]);

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          key="entry-overlay"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="fixed inset-0 z-[9999] bg-background flex items-center justify-center overflow-hidden"
        >
          {/* Animated background with energy orbs */}
          <div className="absolute inset-0 overflow-hidden">
            {energyOrbs.map((orb) => (
              <motion.div
                key={orb.id}
                className="absolute rounded-full"
                style={{
                  width: orb.size,
                  height: orb.size,
                  left: `${20 + orb.id * 10}%`,
                  top: `${30 + orb.id * 8}%`,
                  background: `radial-gradient(circle, rgba(${orb.id % 2 === 0 ? '199, 167, 167' : '110, 106, 122'}, 0.3) 0%, transparent 70%)`,
                  filter: 'blur(60px)',
                }}
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.2, 0.6, 0.2],
                  x: [0, (orb.id % 2 === 0 ? 1 : -1) * 100],
                  y: [0, (orb.id % 3 === 0 ? 1 : -1) * 80],
                }}
                transition={{
                  duration: orb.duration,
                  delay: orb.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}

            {/* Background particles */}
            {backgroundParticles.map((particle) => (
              <motion.div
                key={particle.id}
                className="absolute rounded-full"
                style={{
                  width: `${particle.width}px`,
                  height: `${particle.height}px`,
                  left: `${particle.left}%`,
                  top: `${particle.top}%`,
                  background: `radial-gradient(circle, rgba(${particle.color}, ${particle.opacity}) 0%, transparent 70%)`,
                  filter: 'blur(20px)',
                }}
                animate={{
                  scale: [1, 2, 1],
                  opacity: [0.2, 0.8, 0.2],
                  x: [0, particle.xOffset],
                  y: [0, particle.yOffset],
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: particle.delay,
                }}
              />
            ))}
          </div>

          {/* 3D Cube Container with enhanced effects */}
          <motion.div
            className="relative"
            style={{
              perspective: '3000px',
              transformStyle: 'preserve-3d',
            }}
            animate={
              cubeState === 'spinning'
                ? {
                    rotateY: [0, 360],
                    rotateX: [0, 20, 0],
                    scale: [1, 1.1, 1],
                  }
                : cubeState === 'revealing'
                ? {
                    rotateY: 0,
                    rotateX: 0,
                    scale: [1, 1.3, 1],
                  }
                : {
                    scale: [1, 0],
                    rotateY: [0, 720],
                    opacity: [1, 0],
                  }
            }
            transition={{
              duration: cubeState === 'spinning' ? 3 : cubeState === 'revealing' ? 1.5 : 1.5,
              ease: 'easeInOut',
            }}
          >
            {/* Glow effect around cube */}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(199, 167, 167, 0.4) 0%, transparent 70%)',
                filter: 'blur(80px)',
                width: '600px',
                height: '600px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
              }}
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* 3D Cube */}
            <motion.div
              className="relative"
              style={{
                width: '500px',
                height: '500px',
                transformStyle: 'preserve-3d',
              }}
              animate={
                cubeState === 'spinning'
                  ? {
                      rotateY: [0, 360],
                      rotateX: [0, 360],
                      rotateZ: [0, 180],
                    }
                  : {}
              }
              transition={{
                duration: cubeState === 'spinning' ? 5 : 2,
                repeat: cubeState === 'spinning' ? Infinity : 0,
                ease: 'linear',
              }}
            >
              {/* Cube Faces */}
              {[
                { rotate: 'rotateY(0deg)', translateZ: '250px' },
                { rotate: 'rotateY(180deg)', translateZ: '250px' },
                { rotate: 'rotateY(90deg)', translateZ: '250px' },
                { rotate: 'rotateY(-90deg)', translateZ: '250px' },
                { rotate: 'rotateX(90deg)', translateZ: '250px' },
                { rotate: 'rotateX(-90deg)', translateZ: '250px' },
              ].map((face, faceIndex) => {
                const lettersPerFace = Math.ceil(letters.length / 6);
                const startIndex = faceIndex * lettersPerFace;
                const faceLetters = letters.slice(startIndex, startIndex + lettersPerFace);

                return (
                  <motion.div
                    key={faceIndex}
                    className="absolute inset-0 flex items-center justify-center"
                    style={{
                      transform: `${face.rotate} translateZ(${face.translateZ})`,
                      background: `linear-gradient(135deg, rgba(199, 167, 167, 0.1) 0%, rgba(110, 106, 122, 0.1) 100%)`,
                      border: '3px solid rgba(199, 167, 167, 0.4)',
                      backfaceVisibility: 'hidden',
                      boxShadow: 'inset 0 0 50px rgba(199, 167, 167, 0.2), 0 0 100px rgba(199, 167, 167, 0.3)',
                    }}
                  >
                    <div className="grid grid-cols-3 gap-3">
                      {faceLetters.map((letter, letterIndex) => (
                        <motion.div
                          key={letterIndex}
                          className="text-7xl font-bold text-foreground relative"
                          initial={{ opacity: 0, scale: 0, rotateX: -180 }}
                          animate={
                            cubeState === 'revealing'
                              ? { opacity: 1, scale: 1, rotateX: 0, rotateY: 360 }
                              : { opacity: 0.3, scale: 0.8, rotateX: -90 }
                          }
                          transition={{
                            delay: letterIndex * 0.15 + faceIndex * 0.3,
                            duration: 1,
                            type: 'spring',
                            stiffness: 200,
                            damping: 15,
                          }}
                          style={{
                            textShadow: '0 0 30px rgba(199, 167, 167, 0.8), 0 0 60px rgba(110, 106, 122, 0.5)',
                            WebkitTextStroke: '2px rgba(199, 167, 167, 0.5)',
                          }}
                        >
                          {letter === ' ' ? '\u00A0' : letter}
                          {/* Letter glow effect */}
                          <motion.div
                            className="absolute inset-0 blur-xl"
                            style={{
                              background: `radial-gradient(circle, rgba(199, 167, 167, 0.6) 0%, transparent 70%)`,
                            }}
                            animate={{
                              opacity: [0.3, 0.8, 0.3],
                              scale: [1, 1.2, 1],
                            }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }}
                          />
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Explosive particles on exit */}
          {cubeState === 'exiting' && (
            <motion.div className="absolute inset-0">
              {Array.from({ length: 100 }).map((_, i) => {
                const rand = () => Math.random();
                const angle = (i / 100) * 360;
                const distance = 800 + rand() * 400;
                return (
                  <motion.div
                    key={i}
                    className="absolute w-3 h-3 rounded-full bg-dusty-rose"
                    style={{
                      left: '50%',
                      top: '50%',
                      boxShadow: '0 0 20px rgba(199, 167, 167, 1)',
                    }}
                    animate={{
                      x: [0, Math.cos(angle * Math.PI / 180) * distance],
                      y: [0, Math.sin(angle * Math.PI / 180) * distance],
                      opacity: [1, 0.8, 0],
                      scale: [1, 1.5, 0],
                      rotate: [0, 720],
                    }}
                    transition={{
                      duration: 2,
                      delay: rand() * 0.5,
                      ease: 'easeOut',
                    }}
                  />
                );
              })}
            </motion.div>
          )}

          {/* Screen flash on transition */}
          {cubeState === 'exiting' && (
            <motion.div
              className="absolute inset-0 bg-white"
              animate={{
                opacity: [0, 0.3, 0],
              }}
              transition={{
                duration: 0.5,
                ease: 'easeInOut',
              }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
