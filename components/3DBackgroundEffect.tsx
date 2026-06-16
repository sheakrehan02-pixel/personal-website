'use client';

import { motion } from 'framer-motion';

export default function Background3DEffect() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* 3D Grid background */}
      <div className="absolute inset-0" style={{ perspective: '1000px' }}>
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute border border-dusty-rose/5"
            style={{
              left: `${(i % 5) * 20}%`,
              top: `${Math.floor(i / 5) * 20}%`,
              width: '20%',
              height: '20%',
              transformStyle: 'preserve-3d',
            }}
            animate={{
              rotateY: [0, 5, 0],
              rotateX: [0, 5, 0],
            }}
            transition={{
              duration: 10 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    </div>
  );
}
