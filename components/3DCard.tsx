'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useMousePosition } from '@/hooks/useMousePosition';

interface Card3DProps {
  children: React.ReactNode;
  intensity?: number;
}

export default function Card3D({ children, intensity = 10 }: Card3DProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();
  const [isHovered, setIsHovered] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 200 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    
    const rotateXValue = (y / rect.height) * intensity;
    const rotateYValue = (x / rect.width) * -intensity;
    
    rotateX.set(rotateXValue);
    rotateY.set(rotateYValue);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setIsHovered(false);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      animate={{
        scale: isHovered ? 1.02 : 1,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
    >
      <motion.div
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >
        {/* Glow effect on hover */}
        <motion.div
          className="absolute -inset-4 rounded-2xl opacity-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle, rgba(199, 167, 167, 0.4) 0%, transparent 70%)',
            filter: 'blur(20px)',
          }}
          animate={{
            opacity: isHovered ? 0.6 : 0,
            scale: isHovered ? 1.2 : 1,
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Card content */}
        <div className="relative z-10">
          {children}
        </div>

        {/* Reflective shine effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 pointer-events-none"
          style={{
            background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, transparent 50%)',
            mixBlendMode: 'overlay',
          }}
          animate={{
            opacity: isHovered ? 0.3 : 0,
            x: isHovered ? ['-100%', '100%'] : 0,
          }}
          transition={{
            opacity: { duration: 0.3 },
            x: { duration: 1.5, repeat: Infinity, repeatDelay: 2 },
          }}
        />
      </motion.div>
    </motion.div>
  );
}
