'use client';

import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { IDENTITY_WORDS } from '@/lib/constants';
import Card3D from '@/components/3DCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const words = IDENTITY_WORDS;

export default function Identity() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start center', 'end center'],
  });

  useEffect(() => {
    if (!sectionRef.current || !pinnedRef.current) return;

    gsap.to(pinnedRef.current, {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        pin: pinnedRef.current,
        pinSpacing: true,
      },
    });

    words.forEach((word, index) => {
      const wordElement = pinnedRef.current?.querySelector(`.word-${index}`);
      if (!wordElement) return;

      gsap.fromTo(
        wordElement,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          delay: word.delay,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: `top ${70 + index * 10}%`,
            end: `top ${20 + index * 10}%`,
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const textRotateY = useTransform(scrollYProgress, [0, 0.5, 1], [5, 0, -5]);
  const textScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.98, 1, 0.98]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[300vh] flex items-center justify-center px-4 py-32 bg-background overflow-hidden"
      style={{
        transformStyle: 'preserve-3d',
        perspective: '2000px',
      }}
    >
      {/* 3D Background layers with depth */}
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 50%, rgba(199, 167, 167, 0.05) 0%, transparent 70%)',
          transform: 'translateZ(-300px)',
        }}
      />
      <motion.div
        className="absolute inset-0 z-0"
        style={{
          background: 'radial-gradient(ellipse at 30% 70%, rgba(110, 106, 122, 0.03) 0%, transparent 50%)',
          transform: 'translateZ(-500px)',
        }}
      />
      
      <motion.div 
        ref={pinnedRef} 
        className="w-full relative z-10"
        style={{
          rotateY: textRotateY,
          scale: textScale,
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-4xl md:text-6xl lg:text-7xl leading-relaxed text-foreground font-light">
            {words.map((word, index) => (
              <motion.span
                key={index}
                className={`word-${index} block mb-6 cursor-default inline-block relative`}
                whileHover={{ 
                  scale: 1.05,
                  x: 10,
                  transition: { type: 'spring', stiffness: 400, damping: 17 }
                }}
              >
                {/* Decorative underline */}
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-px bg-gradient-to-r from-dusty-rose to-purple-gray"
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.4 }}
                />
                {word.text}
              </motion.span>
            ))}
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 md:mt-16 text-base md:text-lg text-foreground/60 max-w-3xl mx-auto leading-relaxed"
          >
            Aspiring physician, researcher, and innovator with deep interests in cardiology, biomedical engineering, and artificial intelligence in healthcare. Driven by translating rigorous science into real-world medical impact, with hands-on exposure to clinical environments, independent biomedical research, and technology-driven health initiatives.
          </motion.p>
        </div>
      </motion.div>
    </section>
  );
}
