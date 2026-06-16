'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';

interface CubeLetterProps {
  letter: string;
  index: number;
  isSolving?: boolean;
}

export default function CubeLetter({ letter, index, isSolving = false }: CubeLetterProps) {
  const controls = useAnimation();
  const [currentLetter, setCurrentLetter] = useState(letter);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isSolving && letter !== ' ') {
      const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      
      intervalRef.current = setInterval(() => {
        setCurrentLetter(letters[Math.floor(Math.random() * 26)]);
      }, 100 + index * 20);

      setTimeout(() => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
        setCurrentLetter(letter);
      }, 2000 + index * 200);

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [isSolving, letter, index]);

  useEffect(() => {
    if (isSolving) {
      controls.start({
        rotateY: [0, 360, 720, 1080],
        rotateX: [0, 180, 360],
        transition: {
          duration: 2 + index * 0.2,
          ease: 'easeInOut',
        },
      });
    }
  }, [isSolving, controls, index]);

  if (letter === ' ') {
    return <span className="inline-block w-8 md:w-12 lg:w-16" />;
  }

  return (
    <motion.span
      className="inline-block perspective-1000 mx-2 md:mx-3 lg:mx-4"
      style={{
        transformStyle: 'preserve-3d',
      }}
      animate={controls}
    >
      <motion.div
        className="relative"
        style={{
          width: '1em',
          height: '1em',
          transformStyle: 'preserve-3d',
        }}
        whileHover={{
          rotateY: 180,
          scale: 1.2,
          transition: { duration: 0.6 },
        }}
      >
        {/* Front face */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-dusty-rose/30 to-purple-gray/30 border border-dusty-rose/50 rounded-sm backdrop-blur-sm"
          style={{
            transform: 'translateZ(0.5em)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <span className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground" style={{ textShadow: '0 0 20px rgba(199, 167, 167, 0.5)' }}>
            {currentLetter}
          </span>
        </motion.div>
        
        {/* Back face */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-purple-gray/30 to-dusty-rose/30 border border-purple-gray/50 rounded-sm backdrop-blur-sm"
          style={{
            transform: 'translateZ(-0.5em) rotateY(180deg)',
            backfaceVisibility: 'hidden',
            WebkitBackfaceVisibility: 'hidden',
          }}
        >
          <span className="text-5xl md:text-7xl lg:text-8xl font-bold text-foreground" style={{ textShadow: '0 0 20px rgba(140, 127, 140, 0.5)' }}>
            {currentLetter}
          </span>
        </motion.div>

        {/* Top face */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-b from-dusty-rose/20 to-transparent border border-dusty-rose/30 rounded-sm"
          style={{
            transform: 'rotateX(90deg) translateZ(0.5em)',
          }}
        />

        {/* Bottom face */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-purple-gray/20 to-transparent border border-purple-gray/30 rounded-sm"
          style={{
            transform: 'rotateX(-90deg) translateZ(0.5em)',
          }}
        />

        {/* Right face */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-dusty-rose/15 to-purple-gray/15 border border-dusty-rose/20 rounded-sm"
          style={{
            transform: 'rotateY(90deg) translateZ(0.5em)',
          }}
        />

        {/* Left face */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-l from-purple-gray/15 to-dusty-rose/15 border border-purple-gray/20 rounded-sm"
          style={{
            transform: 'rotateY(-90deg) translateZ(0.5em)',
          }}
        />
      </motion.div>
    </motion.span>
  );
}
