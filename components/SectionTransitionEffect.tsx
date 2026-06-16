'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';

interface SectionTransitionEffectProps {
  children: React.ReactNode;
  sectionId: string;
}

export default function SectionTransitionEffect({ children, sectionId }: SectionTransitionEffectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: false, margin: '-30%' });
  const [showPortal, setShowPortal] = useState(false);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.7, 1, 1, 0.7]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]);
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  useEffect(() => {
    if (isInView && !showPortal) {
      setShowPortal(true);
      const timer = setTimeout(() => setShowPortal(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [isInView, showPortal]);

  return (
    <div ref={ref} className="relative overflow-hidden">
      {/* Portal animation when entering view */}
      <AnimatePresence>
        {showPortal && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: [0, 2.5, 3], opacity: [0, 0.9, 0] }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-[100] pointer-events-none"
            style={{ width: '100vw', height: '100vh' }}
          >
            {/* Rotating portal rings */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full border-2"
                style={{
                  width: `${300 + i * 150}px`,
                  height: `${300 + i * 150}px`,
                  borderColor: `rgba(199, 167, 167, ${0.4 - i * 0.08})`,
                  left: '50%',
                  top: '50%',
                  transform: 'translate(-50%, -50%)',
                }}
                animate={{
                  rotate: 360,
                  scale: [1, 1.3, 1],
                }}
                transition={{
                  rotate: { duration: 2 + i * 0.5, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                }}
              />
            ))}
            {/* Central pulsing glow */}
            <motion.div
              className="absolute rounded-full"
              style={{
                width: '400px',
                height: '400px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(199, 167, 167, 0.4) 0%, transparent 70%)',
              }}
              animate={{
                scale: [1, 1.8, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Seawater washing effect overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(45deg, transparent 30%, rgba(199, 167, 167, 0.05) 50%, transparent 70%)',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '-50%',
          }}
          animate={{
            rotate: [0, 360],
            x: [0, 200, 0],
            y: [0, 100, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <motion.div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(-45deg, transparent 30%, rgba(110, 106, 122, 0.05) 50%, transparent 70%)',
            width: '200%',
            height: '200%',
            top: '-50%',
            left: '-50%',
          }}
          animate={{
            rotate: [360, 0],
            x: [0, -200, 0],
            y: [0, -100, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Content with scroll transforms */}
      <motion.div
        style={{ opacity, scale, y }}
        className="relative z-20"
      >
        {children}
      </motion.div>
    </div>
  );
}
