'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const skillCategories = [
  {
    title: 'Clinical Certifications',
    skills: ['CPR Certification', 'First Aid Certification', 'AED Certification'],
  },
  {
    title: 'Web / UI/UX',
    skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
  },
  {
    title: 'AI / ML Tools',
    skills: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-learn', 'Neural Networks'],
  },
  {
    title: 'Research Tools',
    skills: ['Literature Review', 'Data Analysis', 'Biomedical Research', 'Scientific Writing'],
  },
  {
    title: 'Engineering + Prototyping',
    skills: ['Hardware Design', 'Sensor Integration', 'Rapid Prototyping', 'CAD'],
  },
];

export default function Skills() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.skill-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, scale: 0.9, y: 20 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          delay: index * 0.1,
          ease: 'power2.out',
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
      {/* Depth pattern background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(199, 167, 167, 0.1) 50px, rgba(199, 167, 167, 0.1) 100px)',
        }} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold mb-24 text-center text-foreground tracking-tight"
        >
          Skills & Toolstack
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, index) => (
            <Card3D key={index} intensity={12}>
              <motion.div
                className="skill-item glass p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all group cursor-default relative overflow-hidden"
                whileHover={{ 
                  scale: 1.02,
                  y: -5,
                  transition: { type: 'spring', stiffness: 300, damping: 30 }
                }}
              >
                {/* Animated border on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-dusty-rose/30 opacity-0"
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
                
                <h3 className="text-2xl font-semibold mb-6 text-foreground underline-animate relative z-10">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-3 relative z-10">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skillIndex}
                      className="px-4 py-2 rounded-full bg-graphite border border-white/10 text-foreground/70 text-sm font-mono hover:border-accent/50 hover:text-accent transition-all cursor-default relative overflow-hidden group/skill"
                      whileHover={{ scale: 1.05, y: -2 }}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: skillIndex * 0.05 }}
                    >
                      {/* Skill hover glow */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-dusty-rose/20 to-purple-gray/20 opacity-0 group-hover/skill:opacity-100"
                        transition={{ duration: 0.3 }}
                      />
                      <span className="relative z-10">{skill}</span>
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
