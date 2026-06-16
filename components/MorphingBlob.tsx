'use client';

import { motion } from 'framer-motion';

interface MorphingBlobProps {
  className?: string;
  size?: number;
  color?: string;
}

export default function MorphingBlob({ 
  className = '', 
  size = 400,
  color = 'rgba(199, 167, 167, 0.2)'
}: MorphingBlobProps) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
      }}
      animate={{
        scale: [1, 1.2, 0.8, 1],
        borderRadius: ['30% 70% 70% 30% / 30% 30% 70% 70%', '60% 40% 30% 70% / 60% 30% 70% 40%', '30% 60% 70% 40% / 50% 60% 30% 60%', '30% 70% 70% 30% / 30% 30% 70% 70%'],
        x: [0, 50, -30, 0],
        y: [0, -40, 30, 0],
      }}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
