'use client';

import { useRef, useEffect, useState, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'framer-motion';

export default function EndPage() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visitorCount, setVisitorCount] = useState(0);
  const isInView = useInView(sectionRef, { once: true, margin: '-50%' });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Rocket animation transforms
  const rocketY = useTransform(scrollYProgress, [0, 0.6], ['100vh', '-200vh']);
  const rocketX = useTransform(scrollYProgress, [0, 0.6], ['50%', '50%']);
  const rocketScale = useTransform(scrollYProgress, [0, 0.3, 0.6], [0.5, 1, 3]);
  const rocketRotation = useTransform(scrollYProgress, [0, 0.6], [0, -45]);

  // Planet animation transforms
  const planetScale = useTransform(scrollYProgress, [0.4, 0.8, 1], [0.3, 2, 5]);
  const planetOpacity = useTransform(scrollYProgress, [0.4, 0.8, 1], [0, 1, 1]);
  
  // Text animations
  const textOpacity = useTransform(scrollYProgress, [0.7, 0.9], [0, 1]);
  const textY = useTransform(scrollYProgress, [0.7, 0.9], [100, 0]);
  const numberOpacity = useTransform(scrollYProgress, [0.85, 1], [0, 1]);

  // Screen fade to black
  const screenOpacity = useTransform(scrollYProgress, [0.9, 1], [0, 1]);

  // Stars
  const stars = useMemo(() => {
    return Array.from({ length: 200 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      twinkleDelay: Math.random() * 3,
    }));
  }, []);

  // Get or set visitor count from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('visitorCount');
      const count = stored ? parseInt(stored, 10) + 1 : 1;
      localStorage.setItem('visitorCount', count.toString());
      setVisitorCount(count);
    }
  }, []);

  // Format number with commas
  const formatNumber = (num: number) => {
    return num.toLocaleString();
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[300vh] bg-black overflow-hidden"
    >
      {/* Stars background - only visible in end section */}
      <div className="absolute inset-0 z-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-white/40"
            style={{
              left: `${star.x}%`,
              top: `${star.y}%`,
              width: star.size,
              height: star.size,
            }}
            animate={{
              opacity: [0.2, 0.6, 0.2],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              delay: star.twinkleDelay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Rocket */}
      <motion.div
        className="fixed top-0 left-1/2 z-20 origin-center"
        style={{
          x: rocketX,
          y: rocketY,
          scale: rocketScale,
          rotate: rocketRotation,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <motion.div
          className="relative w-32 h-96"
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {/* Rocket body */}
          <div className="absolute inset-0">
            {/* Main body */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-16 h-64 bg-gradient-to-b from-gray-400 via-gray-600 to-gray-800 rounded-t-full" />
            
            {/* Rocket nose */}
            <div className="absolute left-1/2 top-0 -translate-x-1/2 w-0 h-0 border-l-[16px] border-r-[16px] border-b-[32px] border-l-transparent border-r-transparent border-b-orange-500" />
            
            {/* Rocket fins */}
            <div className="absolute left-1/2 bottom-0 -translate-x-1/2">
              <div className="absolute left-0 bottom-0 w-0 h-0 border-l-[24px] border-r-0 border-t-[32px] border-l-transparent border-r-transparent border-t-red-600" />
              <div className="absolute right-0 bottom-0 w-0 h-0 border-r-[24px] border-l-0 border-t-[32px] border-r-transparent border-l-transparent border-t-red-600" />
            </div>

            {/* Engine fire */}
            <motion.div
              className="absolute left-1/2 bottom-0 -translate-x-1/2"
              animate={{
                scaleY: [1, 1.5, 1],
                opacity: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div className="w-12 h-24 bg-gradient-to-t from-yellow-400 via-orange-500 to-red-600 rounded-b-full blur-sm" />
              <div className="absolute inset-0 w-8 h-20 bg-gradient-to-t from-yellow-300 via-orange-400 to-red-500 rounded-b-full blur-md" />
            </motion.div>

            {/* Rocket glow */}
            <motion.div
              className="absolute inset-0 blur-2xl"
              style={{
                background: 'radial-gradient(circle, rgba(255, 165, 0, 0.3) 0%, transparent 70%)',
              }}
              animate={{
                opacity: [0.5, 0.8, 0.5],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          </div>
        </motion.div>

        {/* Rocket trail particles */}
        <motion.div className="absolute top-full left-1/2 -translate-x-1/2 w-2">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-3 h-3 rounded-full bg-orange-500"
              style={{
                left: '50%',
                top: `${i * 20}px`,
              }}
              animate={{
                y: [0, 100],
                opacity: [1, 0],
                scale: [1, 0],
                x: [(Math.random() - 0.5) * 20],
              }}
              transition={{
                duration: 1,
                delay: i * 0.05,
                repeat: Infinity,
                ease: 'easeOut',
              }}
            />
          ))}
        </motion.div>
      </motion.div>

      {/* Planet */}
      <motion.div
        className="fixed top-1/2 left-1/2 z-30 origin-center"
        style={{
          x: '-50%',
          y: '-50%',
          scale: planetScale,
          opacity: planetOpacity,
        }}
      >
        <div className="relative">
          {/* Planet sphere */}
          <div 
            className="w-96 h-96 rounded-full relative overflow-hidden"
            style={{
              background: 'radial-gradient(circle, #60a5fa 0%, #2563eb 50%, #1e3a8a 100%)',
            }}
          >
            {/* Planet surface details */}
            <div className="absolute inset-0 bg-gradient-to-b from-green-500/30 via-blue-600/50 to-blue-900/70 rounded-full" />
            <div className="absolute top-10 left-20 w-32 h-20 bg-green-600/40 rounded-full blur-sm" />
            <div className="absolute bottom-20 right-32 w-24 h-16 bg-green-500/30 rounded-full blur-sm" />
            <div className="absolute top-32 right-20 w-20 h-24 bg-green-700/40 rounded-full blur-sm" />
            
            {/* Planet glow */}
            <motion.div
              className="absolute -inset-20 rounded-full bg-blue-500/20 blur-3xl"
              animate={{
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.1, 1],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />

            {/* Atmosphere glow */}
            <div className="absolute -inset-10 rounded-full border-4 border-blue-400/30 blur-xl" />
          </div>

          {/* Planet rings */}
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-blue-400/20 rounded-full"
              style={{
                width: `${400 + i * 60}px`,
                height: `${400 + i * 60}px`,
              }}
              animate={{
                rotateZ: 360 * (i % 2 === 0 ? 1 : -1),
              }}
              transition={{
                duration: 20 + i * 5,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      </motion.div>

      {/* Thank you text */}
      <motion.div
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-40 text-center"
        style={{
          opacity: textOpacity,
          y: textY,
        }}
      >
        <motion.h2
          className="text-5xl md:text-7xl font-bold text-white mb-8"
          initial={{ opacity: 0, scale: 0.5 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, type: 'spring', stiffness: 200 }}
        >
          Thank you for looking into my site
        </motion.h2>
        
        <motion.div
          className="text-3xl md:text-5xl text-white/80"
          style={{
            opacity: numberOpacity,
          }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          You are the{' '}
          <motion.span
            className="inline-block text-yellow-400 font-bold"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            animate={{
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              duration: 0.8, 
              delay: 1,
              type: 'spring',
              stiffness: 200,
              scale: {
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              },
            }}
          >
            {formatNumber(visitorCount)}
          </motion.span>
          {' '}person to look at my website
        </motion.div>
      </motion.div>

      {/* Screen fade to black (entering planet) */}
      <motion.div
        className="fixed inset-0 bg-black z-50"
        style={{
          opacity: screenOpacity,
        }}
      />

      {/* Space dust particles - only in end section */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-white/30 rounded-full z-10"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 200],
            y: [0, (Math.random() - 0.5) * 200],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            delay: Math.random() * 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </section>
  );
}
