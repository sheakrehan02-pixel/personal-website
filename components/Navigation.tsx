'use client';

import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { NAVIGATION_ITEMS } from '@/lib/constants';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0.8, 1]);
  const y = useTransform(scrollYProgress, [0, 0.1], [0, 10]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-white/10"
      style={{ 
        opacity,
        y,
        boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.3)' : 'none',
      }}
      animate={{
        backgroundColor: scrolled ? 'rgba(26, 26, 26, 0.95)' : 'rgba(26, 26, 26, 0.85)',
      }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <motion.a 
            href="#hero" 
            className="text-lg font-semibold text-foreground relative"
            whileHover={{ 
              scale: 1.1,
              x: 5,
            }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 400, damping: 17 }}
          >
            <motion.span
              className="absolute -inset-2 rounded-lg bg-dusty-rose/20"
              initial={{ opacity: 0, scale: 0 }}
              whileHover={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3 }}
            />
            <span className="relative z-10">Rehan Sheak</span>
            <motion.div
              className="absolute -bottom-1 left-0 h-1 bg-gradient-to-r from-dusty-rose to-purple-gray rounded-full"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.4 }}
            />
          </motion.a>
          <div className="flex gap-8">
            {NAVIGATION_ITEMS.map((item) => (
              <motion.a
                key={item.id}
                href={item.href}
                className="text-sm text-foreground/60 hover:text-foreground transition-colors relative px-3 py-2 rounded-lg"
                whileHover={{ 
                  y: -3,
                  scale: 1.1,
                }}
                whileTap={{ scale: 0.9 }}
                onHoverStart={() => setHoveredItem(item.id)}
                onHoverEnd={() => setHoveredItem(null)}
                transition={{ type: 'spring', stiffness: 400, damping: 17 }}
              >
                {/* Glowing background on hover */}
                <AnimatePresence>
                  {hoveredItem === item.id && (
                    <motion.div
                      className="absolute inset-0 rounded-lg bg-gradient-to-r from-dusty-rose/20 via-purple-gray/20 to-dusty-rose/20"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      transition={{ duration: 0.3 }}
                      style={{
                        filter: 'blur(8px)',
                      }}
                    />
                  )}
                </AnimatePresence>

                {/* Animated underline */}
                <motion.span
                  className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-dusty-rose via-purple-gray to-dusty-rose rounded-full"
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    boxShadow: '0 0 10px rgba(199, 167, 167, 0.6)',
                  }}
                />

                {/* Pulsing dot */}
                <motion.span
                  className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-dusty-rose"
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ 
                    opacity: [0, 1, 0.7, 1],
                    scale: [0, 1.5, 1, 1.2],
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    boxShadow: '0 0 10px rgba(199, 167, 167, 0.8)',
                  }}
                />

                <span className="relative z-10 block">{item.label}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Progress bar at bottom */}
      <motion.div
        className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-dusty-rose via-purple-gray to-dusty-rose"
        style={{
          scaleX: scrollYProgress,
          transformOrigin: 'left',
        }}
      />
    </motion.nav>
  );
}
