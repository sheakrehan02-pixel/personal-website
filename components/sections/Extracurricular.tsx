'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const activities = [
  {
    title: 'Biology & Research Club',
    role: 'Member',
    period: '2024 – Present',
    description: 'Engage in advanced biological discussions spanning genetics, physiology, and biotechnology with emphasis on competition preparation, including the International Biology Olympiad and USA Biology Bowl.',
  },
  {
    title: 'USA Biology Bowl',
    role: 'Participant',
    period: '2025 – Present',
    description: 'Compete in national-level biology competition covering advanced topics in molecular biology, genetics, ecology, and physiology, developing deep conceptual mastery and rapid analytical reasoning under competitive conditions.',
  },
  {
    title: 'Debate & Speech',
    role: 'Extemporaneous Speaking',
    period: '2024 – Present',
    description: 'Dedicated 200+ hours to analyzing and presenting arguments on global scientific, political, and economic issues. Competed in regional tournaments requiring rapid synthesis of evidence-based arguments under timed conditions.',
  },
  {
    title: 'Music Production',
    role: 'Producer',
    period: '2024 – Present',
    description: 'Produced 20+ original instrumental tracks across hip-hop, electronic, and ambient genres. Developed creative discipline, technical precision, and long-term project execution skills.',
  },
];

export default function Extracurricular() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.activity-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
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
      {/* Depth background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-purple-gray/5 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold mb-24 text-center text-foreground tracking-tight"
        >
          Extracurricular
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {activities.map((activity, index) => (
            <Card3D key={index} intensity={10}>
              <motion.div
                className="activity-item glass p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-colors cursor-default relative overflow-hidden"
                whileHover={{ 
                  scale: 1.03,
                  y: -5,
                  transition: { type: 'spring', stiffness: 300, damping: 30 }
                }}
              >
                {/* Diagonal accent line */}
                <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-dusty-rose/30 to-transparent" />
                <div className="absolute bottom-0 right-0 w-px h-full bg-gradient-to-t from-transparent via-purple-gray/30 to-transparent" />
                
                <h3 className="text-2xl font-semibold mb-2 text-foreground underline-animate relative z-10">
                  {activity.title}
                </h3>
                <p className="text-accent/80 font-mono text-xs mb-4 uppercase tracking-widest relative z-10">
                  {activity.role}
                </p>
                <p className="text-foreground/50 text-sm font-mono mb-4 relative z-10">{activity.period}</p>
                <p className="text-foreground/70 leading-relaxed text-sm relative z-10">{activity.description}</p>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
