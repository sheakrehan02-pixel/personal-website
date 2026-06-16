'use client';

import { motion } from 'framer-motion';

interface AnimatedGradientProps {
  className?: string;
  colors?: string[];
}

export default function AnimatedGradient({ 
  className = '', 
  colors = ['rgba(199, 167, 167, 0.1)', 'rgba(110, 106, 122, 0.1)', 'rgba(240, 224, 176, 0.1)']
}: AnimatedGradientProps) {
  return (
    <motion.div
      className={`absolute inset-0 ${className}`}
      style={{
        background: `radial-gradient(circle at var(--x, 50%) var(--y, 50%), ${colors[0]} 0%, ${colors[1]} 40%, ${colors[2]} 100%, transparent 100%)`,
      }}
      animate={{
        '--x': ['0%', '100%', '0%'],
        '--y': ['0%', '100%', '0%'],
      } as any}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}
