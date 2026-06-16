'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Card3D from '@/components/3DCard';
import { useMousePosition } from '@/hooks/useMousePosition';
import type { Project } from '@/lib/types';

const projects: Project[] = [
  {
    id: 'blindaid',
    title: 'BlindAid',
    subtitle: 'Smart Mobility Cane',
    description: 'Co-led the design and development of a smart assistive cane integrating multi-directional sensors and real-time feedback. Engineered to improve safety, independence, and spatial awareness for visually impaired individuals.',
    achievement: 'Advanced twice to the Conrad Challenge Innovation Stage (Top 10%), placing in the top ~10% of global teams. Recognized for developing a scalable assistive healthcare technology evaluated by NASA scientists, industry leaders, and Fortune 500 executives.',
    link: 'https://blindaid.world',
    video: '/media/conrad-video.mp4',
    category: 'Healthcare',
  },
  {
    id: 'alzheimer-ai',
    title: 'AI Alzheimer\'s Research',
    subtitle: 'Early Disease Prediction',
    description: 'Conducted independent biomedical research exploring artificial intelligence approaches to early-onset Alzheimer\'s disease prediction. Synthesized neuroscience literature to identify blood–brain barrier biomarkers relevant to early diagnosis.',
    achievement: 'Qualified for Dallas Science & Engineering Fair (2025, 2026) with independent research in AI-driven biomedical prediction systems and biomaterials engineering.',
    link: null,
    video: '',
    category: 'Research',
  },
  {
    id: 'speech-ai',
    title: 'AI for Education & Creativity',
    subtitle: 'Speech & Music Applications',
    description: 'Developing two AI-powered applications expanding access to skill-building through experimentation and self-directed learning. Speech-training platform integrates real-time vocal analysis, AI-generated prompts, and current-events scraping.',
    achievement: 'In Development — Speech App & Music App',
    link: null,
    video: '',
    category: 'Education',
  },
];

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const mousePosition = useMousePosition();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section 
      id="projects" 
      ref={sectionRef} 
      className="relative bg-background min-h-screen py-32 px-6 overflow-hidden"
    >
      {/* Dynamic depth background responding to mouse */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x ? (mousePosition.x / window.innerWidth) * 100 : 50}% ${mousePosition.y ? (mousePosition.y / window.innerHeight) * 100 : 50}%, rgba(199, 167, 167, 0.08) 0%, transparent 50%)`,
          }}
          transition={{ duration: 0.3 }}
        />
        
        {/* Floating geometric shapes */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-lg border border-dusty-rose/10"
            style={{
              width: 100 + i * 30,
              height: 100 + i * 30,
              left: `${20 + i * 15}%`,
              top: `${10 + i * 20}%`,
              transformStyle: 'preserve-3d',
            }}
            animate={{
              rotateY: [0, 360],
              rotateX: [0, 180, 360],
              y: [0, -50, 0],
            }}
            transition={{
              duration: 10 + i * 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 0.5,
            }}
          />
        ))}
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50, rotateX: -90 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 md:mb-16 text-center text-foreground text-6xl md:text-8xl font-bold"
          style={{
            transformStyle: 'preserve-3d',
            textShadow: '0 0 40px rgba(199, 167, 167, 0.3)',
          }}
        >
          Selected Projects
        </motion.h2>

        <div className="space-y-32">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} isMobile={isMobile} mousePosition={mousePosition} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index, isMobile, mousePosition }: { project: Project; index: number; isMobile: boolean; mousePosition: { x: number | null; y: number | null } }) {
  const cardRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.7, 1, 1, 0.7]);
  const titleScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.998, 1, 0.998]);
  const x = useTransform(scrollYProgress, [0, 1], index % 2 === 0 ? [-40, 40] : [40, -40]);

  return (
    <Card3D intensity={12}>
      <motion.div
        ref={cardRef}
        style={{ opacity, x, transformStyle: 'preserve-3d' }}
        className="group project-card cursor-default interactive bg-background relative overflow-hidden"
        whileHover={{ 
          x: 10,
          rotateY: 2,
          transition: { type: 'spring', stiffness: 300, damping: 30 }
        }}
      >
        {/* Animated gradient background */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x && cardRef.current ? ((mousePosition.x - cardRef.current.getBoundingClientRect().left) / cardRef.current.offsetWidth) * 100 : 50}% ${mousePosition.y && cardRef.current ? ((mousePosition.y - cardRef.current.getBoundingClientRect().top) / cardRef.current.offsetHeight) * 100 : 50}%, rgba(199, 167, 167, 0.15) 0%, transparent 70%)`,
          }}
        />
        
        {/* Decorative 3D line with depth */}
        <motion.div
          className="absolute left-0 top-0 bottom-0 w-2"
          style={{
            background: 'linear-gradient(to bottom, rgba(199, 167, 167, 0.6), rgba(110, 106, 122, 0.6), transparent)',
            transform: 'translateZ(10px)',
          }}
          animate={{
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Corner decorations */}
        <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-dusty-rose/40" />
        <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-purple-gray/40" />
        
        <div className="max-w-7xl mx-auto pl-10 relative z-10">
          {/* 3D Project number */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: -90 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: index * 0.2 }}
            className="absolute -left-8 top-0 text-9xl font-bold"
            style={{
              color: 'rgba(199, 167, 167, 0.08)',
              transformStyle: 'preserve-3d',
              textShadow: '0 0 30px rgba(199, 167, 167, 0.2)',
            }}
            whileHover={{
              rotateY: 360,
              scale: 1.2,
              transition: { duration: 0.8 }
            }}
          >
            {(index + 1).toString().padStart(2, '0')}
          </motion.div>

          {/* Title with letter-by-letter animation */}
          <div className="mb-6 md:mb-8">
            <motion.h3
              style={{ scale: titleScale, transformStyle: 'preserve-3d' }}
              initial={{ opacity: 0, y: 30, rotateX: -15 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              whileHover={{ 
                scale: 1.02,
                transition: { type: 'spring', stiffness: 400, damping: 17 }
              }}
              className="mb-3 md:mb-4 text-foreground cursor-default inline-block text-5xl md:text-6xl font-bold"
            >
              {project.title.split('').map((letter, i) => (
                <motion.span
                  key={i}
                  className="inline-block"
                  initial={{ opacity: 0, y: 20, rotateX: -90 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  whileHover={{
                    rotateY: 360,
                    scale: 1.3,
                    y: -10,
                    transition: { duration: 0.4 }
                  }}
                >
                  {letter === ' ' ? '\u00A0' : letter}
                </motion.span>
              ))}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-lg md:text-xl text-foreground/60 font-mono"
            >
              {project.subtitle}
            </motion.p>
          </div>

          {/* Description with word animation */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-foreground/70 leading-relaxed mb-6 md:mb-8 max-w-4xl"
          >
            {project.description}
          </motion.p>

          {/* Achievement with animated border */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mb-6 md:mb-8 pl-8 border-l-4 border-dusty-rose/40 relative"
          >
            <motion.div
              className="absolute left-0 top-0 bottom-0 w-1 bg-dusty-rose"
              animate={{
                scaleY: [0, 1, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              style={{ transformOrigin: 'top' }}
            />
            <p className="text-lg md:text-xl text-foreground/60 leading-relaxed max-w-4xl">{project.achievement}</p>
          </motion.div>

          {/* Links with 3D effect */}
          {project.link && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-8"
            >
              <motion.a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-foreground font-mono text-base transition-colors inline-flex items-center gap-3 group"
                whileHover={{ x: 10, scale: 1.1 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <motion.span
                  animate={{ rotateY: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="inline-block text-2xl"
                >
                  ⮡
                </motion.span>
                View Project
              </motion.a>
            </motion.div>
          )}
        </div>

        {/* Subtle floating particles on hover */}
        <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-dusty-rose/40"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, (Math.random() - 0.5) * 20, 0],
                opacity: [0.4, 0.8, 0.4],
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
      </motion.div>
    </Card3D>
  );
}
