'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const goals = [
  {
    title: 'Medical & Biotech Research',
    description: 'Pursue advanced research in synthetic biology, biomaterials, and environmental health, exploring innovations such as photosynthetic cement for carbon capture, enzyme-based biosensors for water safety, and quantum dot cooling films.',
    targets: 'BioGENEius, JSHS, USABO, Conrad Challenge',
  },
  {
    title: 'Healthcare Innovation & Entrepreneurship',
    description: 'Continue designing mobile health technologies addressing urgent medical needs, including trauma-responsive mental health tools, silent alert systems for at-risk patients, and personalized medicine platforms.',
    targets: 'Hospital internships, Student-run Bioengineering Club',
  },
  {
    title: 'Science Communication & Engagement',
    description: 'Expand a digital platform translating biomedical advances for patients, students, and early-career researchers. Apply human-centered design to health apps for competitions such as the Congressional App Challenge.',
    targets: 'RSI, SIMR, Clark Scholars',
  },
];

export default function FutureGoals() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.goal-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, scale: 0.95 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          delay: index * 0.15,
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
      {/* Depth background with gradient mesh */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, rgba(199, 167, 167, 0.2) 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, rgba(110, 106, 122, 0.2) 0%, transparent 50%)
          `,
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
          Future Goals
        </motion.h2>

        <div className="space-y-12">
          {goals.map((goal, index) => (
            <Card3D key={index} intensity={10}>
              <motion.div
                className="goal-item glass p-10 rounded-2xl border border-white/5 hover:border-white/10 transition-colors cursor-default relative overflow-hidden"
                whileHover={{ 
                  scale: 1.01,
                  y: -5,
                  transition: { type: 'spring', stiffness: 300, damping: 30 }
                }}
              >
                {/* Side accent bar */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-dusty-rose via-purple-gray to-transparent" />
                
                <h3 className="text-3xl font-semibold mb-4 text-foreground underline-animate relative z-10">
                  {goal.title}
                </h3>
                <p className="text-foreground/70 mb-6 leading-relaxed text-lg relative z-10">
                  {goal.description}
                </p>
                <div className="pt-6 border-t border-white/5 relative z-10">
                  <p className="text-sm font-mono text-accent/80 uppercase tracking-widest mb-2">
                    Target Programs
                  </p>
                  <p className="text-foreground/60 font-mono text-sm">{goal.targets}</p>
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
