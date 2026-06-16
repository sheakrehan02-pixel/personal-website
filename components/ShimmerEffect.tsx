'use client';

import { motion } from 'framer-motion';

interface ShimmerEffectProps {
  children: React.ReactNode;
  className?: string;
}

export default function ShimmerEffect({ children, className = '' }: ShimmerEffectProps) {
  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.3 },
      }}
    >
      {children}
      <motion.div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-white/10 to-transparent"
        initial={{ x: '-100%' }}
        animate={{ x: '200%' }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    </motion.div>
  );
}
