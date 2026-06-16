'use client';

import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Card3D from '@/components/3DCard';
import { useMousePosition } from '@/hooks/useMousePosition';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const achievements = [
  {
    title: 'Conrad Challenge — Innovation Stage Qualifier',
    subtitle: '2025, 2026',
    description: 'Selected twice to the Innovation Stage, placing among the top international submissions for designing an assistive healthcare technology evaluated by scientists, engineers, and industry professionals.',
    accent: 'from-purple-500/20 to-pink-500/20',
    borderAccent: 'border-purple-500/30',
  },
  {
    title: 'Dallas Science & Engineering Fair Qualifier',
    subtitle: '2025, 2026',
    description: 'Qualified with independent research in AI-driven biomedical prediction systems and biomaterials engineering for wildfire-resilient infrastructure.',
    accent: 'from-green-500/20 to-emerald-500/20',
    borderAccent: 'border-green-500/30',
  },
  {
    title: 'Hebron & The Colony Debate Tournament Semifinalist',
    subtitle: '2025',
    description: 'Advanced to semifinal rounds in highly competitive regional tournaments through rigorous evidence-based argumentation and analytical reasoning.',
    accent: 'from-orange-500/20 to-red-500/20',
    borderAccent: 'border-orange-500/30',
  },
  {
    title: 'Business Professionals of America — Regional Competitor',
    subtitle: '2025',
    description: 'Competed in professional-level business and leadership events emphasizing communication, analytical problem solving, and teamwork.',
    accent: 'from-indigo-500/20 to-blue-500/20',
    borderAccent: 'border-indigo-500/30',
  },
  {
    title: 'National USA Biology Bowl Participant',
    subtitle: '2025',
    description: 'Competed at the national level in advanced biology topics including molecular biology, genetics, physiology, ecology, and biochemistry, demonstrating sustained academic excellence in the life sciences within a national field of motivated peers.',
    accent: 'from-teal-500/20 to-green-500/20',
    borderAccent: 'border-teal-500/30',
  },
];

export default function Research() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mousePosition = useMousePosition();

  useEffect(() => {
    if (!containerRef.current) return;

    const items = containerRef.current.querySelectorAll('.achievement-item');
    
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { opacity: 0, y: 80, rotateX: -90, scale: 0.8 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          scale: 1,
          duration: 1.2,
          delay: index * 0.15,
          ease: 'back.out(1.7)',
          scrollTrigger: {
            trigger: item,
            start: 'top 85%',
            toggleActions: 'play none none none',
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
      className="relative py-32 px-4 bg-transparent overflow-hidden"
    >
      {/* Dynamic depth background responding to mouse */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(199, 167, 167, 0.12) 0%, transparent 70%)',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(100px)',
            x: typeof window !== 'undefined' && mousePosition.x ? (mousePosition.x - window.innerWidth / 2) / 10 : 0,
            y: typeof window !== 'undefined' && mousePosition.y ? (mousePosition.y - window.innerHeight / 2) / 10 : 0,
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50, rotateX: -30 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-7xl md:text-9xl font-bold mb-24 text-center text-foreground tracking-tight"
          style={{
            transformStyle: 'preserve-3d',
            textShadow: '0 0 40px rgba(199, 167, 167, 0.3)',
          }}
        >
          Honors & Awards
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <AchievementCard 
              key={index} 
              achievement={achievement} 
              index={index}
              mousePosition={mousePosition}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementCard({ 
  achievement, 
  index, 
  mousePosition 
}: { 
  achievement: typeof achievements[0]; 
  index: number;
  mousePosition: { x: number | null; y: number | null };
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <Card3D intensity={15}>
      <motion.div
        ref={cardRef}
        className="achievement-item glass p-8 rounded-2xl border border-white/5 hover:border-white/20 transition-all cursor-default relative overflow-hidden group"
        style={{
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ 
          scale: 1.05,
          y: -10,
          rotateY: 5,
          rotateX: -5,
          transition: { type: 'spring', stiffness: 300, damping: 30 }
        }}
        initial={{ opacity: 0, y: 80, rotateX: -90, scale: 0.8 }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, delay: index * 0.15 }}
      >
        {/* Animated gradient background following mouse */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x && cardRef.current ? ((mousePosition.x - cardRef.current.getBoundingClientRect().left) / cardRef.current.offsetWidth) * 100 : 50}% ${mousePosition.y && cardRef.current ? ((mousePosition.y - cardRef.current.getBoundingClientRect().top) / cardRef.current.offsetHeight) * 100 : 50}%, rgba(199, 167, 167, 0.15) 0%, transparent 70%)`,
          }}
        />
        
        {/* 3D Corner decorations with accent color */}
        <motion.div
          className={`absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 ${achievement.borderAccent} opacity-60`}
          animate={{
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className={`absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 ${achievement.borderAccent} opacity-60`}
          animate={{
            opacity: [0.4, 0.8, 0.4],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        />
        
        {/* Geometric icon element */}
        <motion.div
          className="mb-6 relative z-10"
          initial={{ scale: 0, rotateY: -180 }}
          whileInView={{ scale: 1, rotateY: 0 }}
          viewport={{ once: true }}
          transition={{ 
            delay: index * 0.1,
            duration: 0.8,
            type: 'spring',
            stiffness: 200,
          }}
          whileHover={{
            rotateY: 360,
            scale: 1.1,
            transition: { duration: 0.6 }
          }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className={`w-16 h-16 rounded-lg border-2 ${achievement.borderAccent} bg-gradient-to-br ${achievement.accent} relative overflow-hidden`}>
            {/* Animated shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
            {/* Inner geometric pattern */}
            <div className="absolute inset-2 border border-white/10 rounded" />
          </div>
        </motion.div>
        
        {/* Subtle floating particles on hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-dusty-rose/40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -40, 0],
                x: [0, (Math.random() - 0.5) * 30, 0],
                opacity: [0.3, 0.7, 0.3],
                scale: [0.8, 1, 0.8],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                delay: i * 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
        
        {/* Title with letter-by-letter animation */}
        <h3 className="text-2xl font-semibold mb-3 text-foreground relative z-10">
          {achievement.title.split('').map((letter, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.02 + index * 0.05 }}
              whileHover={{
                scale: 1.2,
                y: -3,
                transition: { duration: 0.2 }
              }}
            >
              {letter === ' ' ? '\u00A0' : letter}
            </motion.span>
          ))}
        </h3>
        
        <p className="text-accent/80 font-mono text-xs mb-4 uppercase tracking-widest relative z-10">
          {achievement.subtitle}
        </p>
        <p className="text-foreground/70 mb-4 leading-relaxed text-sm relative z-10">
          {achievement.description}
        </p>

        {/* Animated accent line */}
        <motion.div
          className={`absolute bottom-0 left-0 h-px bg-gradient-to-r ${achievement.accent} from-dusty-rose to-transparent`}
          initial={{ width: 0 }}
          whileInView={{ width: '100%' }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: index * 0.1 + 0.5 }}
        />
        
        {/* Subtle glow on hover */}
        <motion.div
          className={`absolute -inset-4 rounded-2xl bg-gradient-to-br ${achievement.accent} opacity-0 pointer-events-none blur-xl`}
          whileHover={{ opacity: 0.3 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </Card3D>
  );
}
