'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion';
import { useMousePosition } from '@/hooks/useMousePosition';
import MorphingBlob from '@/components/MorphingBlob';
import ShimmerEffect from '@/components/ShimmerEffect';

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const mousePosition = useMousePosition();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  // Create transforms at top level (hooks must be at top level)
  const invertedSpringX = useTransform(springX, (x) => -x);
  const invertedSpringY = useTransform(springY, (y) => -y);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.2]);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mousePosition.x !== null && mousePosition.y !== null && typeof window !== 'undefined') {
      const centerX = window.innerWidth / 2;
      const centerY = window.innerHeight / 2;
      mouseX.set((mousePosition.x - centerX) / 20);
      mouseY.set((mousePosition.y - centerY) / 20);
    }
  }, [mousePosition, mouseX, mouseY]);

  const name = 'REHAN SHEAK';
  const nameLetters = name.split('');

  if (!mounted) {
    return null;
  }

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center bg-background"
    >
      {/* Dynamic animated background layers */}
      <motion.div
        style={{ y: backgroundY }}
        className="absolute inset-0 z-0 bg-background"
      >
        <div className="absolute inset-0 bg-background" />
        
        {/* Morphing blobs with liquid animation */}
        <MorphingBlob 
          className="top-1/4 left-1/4" 
          size={500} 
          color="rgba(199, 167, 167, 0.25)"
        />
        <MorphingBlob 
          className="bottom-1/4 right-1/4" 
          size={600} 
          color="rgba(110, 106, 122, 0.25)"
        />
        <MorphingBlob 
          className="top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" 
          size={400} 
          color="rgba(240, 224, 176, 0.2)"
        />
        
        {/* Floating orbs that respond to mouse */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(199, 167, 167, 0.2) 0%, transparent 70%)',
            filter: 'blur(80px)',
            x: springX,
            y: springY,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            scale: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
            opacity: { duration: 8, repeat: Infinity, ease: 'easeInOut' },
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(110, 106, 122, 0.2) 0%, transparent 70%)',
            filter: 'blur(80px)',
            x: invertedSpringX,
            y: invertedSpringY,
          }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            scale: { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 },
            opacity: { duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 },
          }}
        />
      </motion.div>

      {/* 3D Grid Lines */}
      <div className="absolute inset-0 z-5 pointer-events-none opacity-10">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-dusty-rose/20"
            style={{
              left: `${i * 5}%`,
              top: 0,
              bottom: 0,
              width: '1px',
            }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3 + i * 0.2,
              repeat: Infinity,
              delay: i * 0.1,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <motion.div
        style={{ 
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className="relative z-10 text-center px-4 max-w-7xl mx-auto pt-20"
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Name with advanced 3D letter effects and shimmer */}
        <ShimmerEffect className="mb-8">
          <div className="flex justify-center items-center gap-3 md:gap-6 whitespace-nowrap overflow-visible px-4">
            {nameLetters.map((letter, index) => (
              <motion.span
                key={index}
                initial={{ 
                  opacity: 0, 
                  y: 100, 
                  rotateX: -180,
                  rotateY: 180,
                  scale: 0,
                }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  rotateX: 0,
                  rotateY: 0,
                  scale: 1,
                }}
                transition={{ 
                  duration: 1.2, 
                  delay: index * 0.08,
                  type: 'spring',
                  stiffness: 200,
                  damping: 15,
                }}
                className="inline-block relative group"
                whileHover={{
                  scale: 1.1,
                  y: -5,
                  transition: { duration: 0.3, ease: 'easeOut' }
                }}
                style={{
                  transformStyle: 'preserve-3d',
                }}
              >
                <motion.span
                  className="text-5xl md:text-7xl lg:text-8xl font-bold gradient-text block relative"
                  style={{
                    textShadow: '0 0 40px rgba(199, 167, 167, 0.4), 0 0 80px rgba(199, 167, 167, 0.2)',
                  }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              </motion.span>
            ))}
          </div>
        </ShimmerEffect>

        {/* Subtitle with word-by-word reveal - Changed motion.p to motion.div to avoid hydration issues */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-xl md:text-2xl text-foreground/70 max-w-3xl mx-auto leading-relaxed mb-4"
        >
          {'Aspiring physician, researcher, and innovator'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + i * 0.1 }}
              className="inline-block mr-2"
              whileHover={{
                scale: 1.1,
                color: 'rgba(199, 167, 167, 1)',
                transition: { duration: 0.2 }
              }}
            >
              {word}
            </motion.span>
          ))}
          <br />
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2 }}
            className="text-foreground/60"
          >
            driven by translating rigorous science into real-world impact.
          </motion.span>
        </motion.div>

        {/* Animated indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="mt-20 flex flex-col items-center gap-4"
        >
          <motion.div
            className="w-12 h-20 border-2 border-dusty-rose/40 rounded-full flex items-start justify-center p-2"
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <motion.div
              className="w-2 h-2 bg-dusty-rose rounded-full"
              animate={{
                y: [0, 24, 0],
                opacity: [1, 0.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
