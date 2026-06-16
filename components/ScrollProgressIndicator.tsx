'use client';

import { useScroll, useTransform, motion } from 'framer-motion';

export default function ScrollProgressIndicator() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-dusty-rose via-purple-gray to-dusty-rose origin-left z-50"
      style={{ scaleX }}
    />
  );
}
