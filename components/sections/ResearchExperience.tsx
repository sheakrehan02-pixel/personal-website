'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ResearchExperience() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.research-experience-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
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
      id="research" 
      className="relative py-32 px-4 bg-background overflow-hidden"
    >
      <div ref={containerRef} className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold mb-24 text-center text-foreground tracking-tight"
        >
          Research Experience
        </motion.h2>

        <div className="space-y-12">
          <Card3D intensity={8}>
            <div className="research-experience-item glass p-10 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-semibold mb-2 text-foreground underline-animate">
                    Independent Researcher — AI for Alzheimer&apos;s Disease Prediction
                  </h3>
                  <p className="text-foreground/60 font-mono text-sm">2024 – Present</p>
                </div>
              </div>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Conducted independent biomedical research exploring machine learning approaches for early Alzheimer&apos;s disease prediction using blood–brain barrier biomarkers.
                </p>
                <p>
                  Performed interdisciplinary literature review across neuroscience, neurology, and computational biology to identify clinically relevant predictors of disease progression.
                </p>
              </div>
              <div className="pt-6 mt-6 border-t border-white/5">
                <p className="text-sm font-mono text-accent/80 uppercase tracking-wider mb-2">Recognition</p>
                <p className="text-foreground/90">
                  Qualified for Dallas Science & Engineering Fair (2025, 2026) with independent research in AI-driven biomedical prediction systems and biomaterials engineering for wildfire-resilient infrastructure.
                </p>
              </div>
            </div>
          </Card3D>

          <Card3D intensity={8}>
            <div className="research-experience-item glass p-10 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-semibold mb-2 text-foreground underline-animate">
                    Provolve — Founder & Lead Author
                  </h3>
                  <p className="text-foreground/60 font-mono text-sm">Science Communication Platform • Present — provolve.net</p>
                </div>
              </div>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Founded a science communication platform translating complex biomedical research into accessible, publication-style analyses.
                </p>
                <p>
                  Author long-form content synthesizing peer-reviewed literature across medicine, biotechnology, neuroscience, and public health, bridging the gap between academic medicine and public understanding.
                </p>
              </div>
            </div>
          </Card3D>

          <Card3D intensity={8}>
            <div className="research-experience-item glass p-10 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-6">
                <div>
                  <h3 className="text-3xl font-semibold mb-2 text-foreground underline-animate">
                    Research-Driven Documentary YouTube Channel
                  </h3>
                  <p className="text-foreground/60 font-mono text-sm">Research Documentary Channel — Creator & Investigator • Present</p>
                </div>
              </div>
              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  Produce documentary-style videos centered on identifying real-world scientific and medical research problems and systematically exploring potential solutions.
                </p>
                <p>
                  Each project begins with literature review and problem framing, followed by hypothesis development, expert context, and evidence-based reasoning presented through long-form visual storytelling.
                </p>
                <p>
                  Emphasizes scientific thinking, interdisciplinary analysis, and original problem-solving rather than commentary or entertainment.
                </p>
              </div>
            </div>
          </Card3D>
        </div>
      </div>
    </section>
  );
}
