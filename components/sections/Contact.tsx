'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { SITE_CONFIG } from '@/lib/constants';
import Card3D from '@/components/3DCard';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const rotateX = useTransform(scrollYProgress, [0, 1], [5, -5]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.02, 1]);

  return (
    <motion.section 
      id="contact" 
      ref={sectionRef}
      className="relative border-t border-white/5 bg-background py-32 px-6 overflow-hidden"
      style={{
        rotateX,
        scale,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
    >
      {/* Final depth background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dusty-rose/5 via-transparent to-purple-gray/5" />
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(199, 167, 167, 0.1) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 md:mb-16 text-foreground text-5xl md:text-7xl font-bold"
        >
          Contact
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-base md:text-lg text-foreground/60 mb-12 md:mb-16"
        >
          Let's connect and explore opportunities
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-8 mb-20 text-left max-w-2xl mx-auto"
        >
          <Card3D intensity={8}>
            <div className="p-8 glass border border-white/10 rounded-2xl relative overflow-hidden">
              {/* Animated background on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-dusty-rose/10 via-purple-gray/10 to-dusty-rose/10 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              <div className="group relative z-10">
                <p className="text-sm font-mono text-foreground/40 uppercase tracking-widest mb-2">Email</p>
                <motion.a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-base md:text-lg text-foreground/80 hover:text-foreground transition-colors block group-hover:translate-x-2 transition-transform inline-block"
                  whileHover={{ x: 5 }}
                >
                  ⮡ {SITE_CONFIG.email}
                </motion.a>
              </div>
            </div>
          </Card3D>

          <Card3D intensity={8}>
            <div className="p-8 glass border border-white/10 rounded-2xl relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-gray/10 via-dusty-rose/10 to-purple-gray/10 opacity-0"
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              />
              
              <div className="relative z-10">
                <p className="text-sm font-mono text-foreground/40 uppercase tracking-widest mb-2">Location</p>
                <p className="text-base md:text-lg text-foreground/80">
                  ⮡ {SITE_CONFIG.location}
                </p>
                <motion.a
                  href={`tel:${SITE_CONFIG.phone.replace(/-/g, '')}`}
                  className="text-xl text-foreground/80 hover:text-foreground transition-colors block mt-2 inline-block"
                  whileHover={{ x: 5 }}
                >
                  ⮡ {SITE_CONFIG.phone}
                </motion.a>
              </div>
            </div>
          </Card3D>
        </motion.div>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-12 md:pt-16 border-t border-white/5"
        >
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-foreground/40 text-sm">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}</p>
            <div className="flex gap-6">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="hover:text-foreground/80 transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
              <span>•</span>
              <span>{SITE_CONFIG.phone}</span>
              <span>•</span>
              <span>{SITE_CONFIG.location}</span>
            </div>
          </div>
        </motion.footer>
      </div>
    </motion.section>
  );
}
