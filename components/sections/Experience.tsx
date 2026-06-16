'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const experiences = [
  {
    title: 'Shadowing Student — Asthma and Allergy Center',
    location: 'Frisco, Texas',
    date: 'June 2026 – Present',
    hours: '4+ hours',
    description: 'Shadowing Dr. Anil Nanda, board-certified allergist and immunologist, in a high-volume outpatient specialty clinic. Observed diagnostic allergy testing, asthma management, immunotherapy protocols, and chronic disease treatment strategies.',
  },
  {
    title: 'Shadowing Student — Natural Pediatrics',
    location: 'Plano, Texas',
    date: 'June 2025',
    hours: '8 hours',
    description: 'Observed pediatric consultations involving preventive care, diagnostics, and longitudinal treatment planning in outpatient settings. Gained exposure to physician–patient communication and clinical decision-making in family-centered care environments.',
  },
  {
    title: 'Shadowing Student — Dental Hub (Dr. Chakrapani)',
    location: 'Frisco, Texas',
    date: '2024',
    hours: '8 hours',
    description: 'Observed clinical dental procedures, patient diagnostics, and outpatient oral healthcare workflows.',
  },
  {
    title: 'Shadowing Student — SSM Health Rehabilitation Hospital',
    location: 'Bridgeton, Missouri',
    date: 'March 2024',
    hours: '20 hours',
    description: 'Observed multidisciplinary inpatient rehabilitation care for neurological and musculoskeletal conditions. Gained insight into coordinated long-term recovery planning across physicians, therapists, and care teams.',
  },
  {
    title: 'Volunteer — Community Medical Camp',
    location: 'India',
    date: '2024',
    hours: 'Volunteer',
    description: 'Supported physicians in patient intake, translation, and clinical assistance during a large-scale outreach serving underserved populations. Gained firsthand exposure to resource-limited healthcare delivery and community medicine.',
  },
];

export default function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.experience-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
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
      {/* Depth background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-purple-gray/5 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold mb-24 text-center text-foreground tracking-tight"
        >
          Clinical Experience
        </motion.h2>

        <div className="space-y-16 relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-dusty-rose/30 via-purple-gray/30 to-transparent hidden md:block" />
          
          {experiences.map((exp, index) => (
            <Card3D key={index} intensity={8}>
              <motion.div
                className="experience-item glass p-10 rounded-2xl border border-white/5 hover:border-white/10 transition-colors cursor-default relative md:pl-16"
                whileHover={{ 
                  scale: 1.01,
                  x: 10,
                  transition: { type: 'spring', stiffness: 300, damping: 30 }
                }}
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-10 w-4 h-4 rounded-full bg-dusty-rose border-4 border-background hidden md:block -translate-x-1/2" />
                
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                  <div>
                    <h3 className="text-3xl font-semibold mb-2 text-foreground underline-animate">
                      {exp.title}
                    </h3>
                    <p className="text-foreground/60 font-mono text-sm">{exp.location}</p>
                  </div>
                  <div className="mt-4 md:mt-0 text-right">
                    <p className="text-foreground/80 font-mono text-sm mb-1">{exp.date}</p>
                    <p className="text-accent/80 font-mono text-xs uppercase tracking-widest">
                      {exp.hours}
                    </p>
                  </div>
                </div>
                <p className="text-foreground/70 leading-relaxed">{exp.description}</p>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </section>
  );
}
