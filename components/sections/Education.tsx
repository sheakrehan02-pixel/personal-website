'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';
import { useMousePosition } from '@/hooks/useMousePosition';
import CountUpNumber from '@/components/CountUpNumber';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const stats = [
  { label: 'Unweighted GPA', value: '4.0', unit: '/ 4.0' },
  { label: 'Weighted GPA', value: '5.309', unit: '/ 6.0' },
  { label: 'Class Rank', value: '18', unit: '/ 476' },
];

export default function Education() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.stat-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, scale: 0.5, rotationY: -180 },
        {
          opacity: 1,
          scale: 1,
          rotationY: 0,
          duration: 1.2,
          delay: index * 0.2,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <section 
      ref={containerRef} 
      className="relative py-32 px-4 bg-background overflow-hidden"
    >
      {/* Dynamic depth background responding to mouse */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(199, 167, 167, 0.15) 0%, transparent 70%)',
            filter: 'blur(100px)',
            x: mousePosition.x ? (mousePosition.x - window.innerWidth / 2) / 15 : 0,
            y: mousePosition.y ? (mousePosition.y - window.innerHeight / 2) / 15 : 0,
          }}
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold mb-16 text-center text-foreground tracking-tight"
        >
          Education
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center text-foreground/60 mb-16 text-xl md:text-2xl"
        >
          Centennial High School, Frisco, Texas
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <NumberCard key={index} stat={stat} index={index} mousePosition={mousePosition} />
          ))}
        </div>
      </div>
    </section>
  );
}

function NumberCard({ stat, index, mousePosition }: { stat: typeof stats[0]; index: number; mousePosition: { x: number | null; y: number | null } }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <Card3D intensity={15}>
      <motion.div
        ref={cardRef}
        className="stat-item glass p-8 rounded-2xl border border-white/5 text-center cursor-default relative overflow-hidden group"
        whileHover={{ 
          scale: 1.1,
          y: -10,
          rotateY: 5,
          rotateX: 5,
          transition: { type: 'spring', stiffness: 300, damping: 30 }
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Animated background gradient following mouse */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x && cardRef.current ? ((mousePosition.x - cardRef.current.getBoundingClientRect().left) / cardRef.current.offsetWidth) * 100 : 50}% ${mousePosition.y && cardRef.current ? ((mousePosition.y - cardRef.current.getBoundingClientRect().top) / cardRef.current.offsetHeight) * 100 : 50}%, rgba(199, 167, 167, 0.2) 0%, transparent 70%)`,
          }}
        />
        
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-dusty-rose/30" />
        <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-purple-gray/30" />
        
        <p className="text-sm font-mono text-foreground/40 mb-6 uppercase tracking-widest relative z-10">
          {stat.label}
        </p>
        
        <div className="flex items-baseline justify-center gap-2 relative z-10">
          {/* Count-up number with 3D effect */}
          <motion.span 
            className="text-6xl md:text-7xl font-bold inline-block"
            style={{
              background: 'linear-gradient(135deg, #F5F5F5 0%, #B0B0B0 50%, #F5F5F5 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              backgroundSize: '200% 200%',
              transformStyle: 'preserve-3d',
            }}
            initial={{ 
              opacity: 0, 
              scale: 0,
              rotateX: -90,
              y: 50,
            }}
            whileInView={{ 
              opacity: 1, 
              scale: 1,
              rotateX: 0,
              y: 0,
            }}
            viewport={{ once: true }}
            transition={{ 
              delay: index * 0.15,
              type: 'spring',
              stiffness: 200,
              damping: 15,
              backgroundPosition: {
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              },
            }}
            whileHover={{
              scale: 1.3,
              rotateY: 360,
              rotateZ: 15,
              transition: { duration: 0.6, type: 'spring', stiffness: 400 }
            }}
            animate={{
              backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'],
            }}
          >
            <CountUpNumber 
              value={stat.value} 
              duration={2.5}
              decimals={stat.value.includes('.') ? (stat.value.split('.')[1]?.length || 0) : 0}
            />
          </motion.span>
          
          {stat.unit && (
            <motion.span 
              className="text-2xl text-foreground/40"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 + 1 }}
            >
              {stat.unit}
            </motion.span>
          )}
        </div>

        {/* Floating particles on hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-dusty-rose"
              style={{
                left: '50%',
                top: '50%',
              }}
              animate={{
                x: (Math.random() - 0.5) * 200,
                y: (Math.random() - 0.5) * 200,
                opacity: [1, 0],
                scale: [1, 0],
              }}
              transition={{
                duration: 1.5,
                delay: i * 0.1,
                repeat: Infinity,
              }}
            />
          ))}
        </div>
      </motion.div>
    </Card3D>
  );
}
