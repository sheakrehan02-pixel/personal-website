'use client';

import { useState, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Card3D from '@/components/3DCard';
import type { MediaItem } from '@/lib/types';

const mediaItems: MediaItem[] = [
  {
    id: '1',
    type: 'video',
    src: '/media/conrad-video.mp4',
    title: 'Conrad Challenge Video',
    description: 'Final presentation video for the Conrad Challenge Innovation Stage',
    category: 'Projects',
  },
];

export default function MediaGallery() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<string>('all');

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scrollOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const filteredItems = filter === 'all' 
    ? mediaItems 
    : mediaItems.filter(item => item.category && item.category.toLowerCase() === filter.toLowerCase());

  const categories = ['all', ...Array.from(new Set(mediaItems.map(item => item.category).filter(Boolean)))];

  return (
    <motion.section
      ref={sectionRef}
      id="media"
      className="relative py-32 px-4 bg-background min-h-screen overflow-hidden"
      style={{ opacity: scrollOpacity }}
    >
      {/* Depth background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dusty-rose/3 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <h2 className="text-7xl md:text-9xl font-bold mb-8 text-foreground tracking-tight">
            Media Gallery
          </h2>
          <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto">
            A curated collection of videos and visual content showcasing my work and projects.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, index) => (
            <Card3D key={item.id} intensity={10}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass border border-white/5 rounded-xl overflow-hidden hover:border-white/10 transition-colors cursor-default relative group"
              >
                {/* Corner accent */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-dusty-rose/20 to-transparent rounded-bl-full z-10" />
                
                {item.type === 'video' && (
                  <video
                    src={item.src}
                    className="w-full h-auto"
                    controls
                    muted
                    loop
                  />
                )}
                <div className="p-6 relative z-10">
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="text-sm text-foreground/60">{item.description}</p>
                  )}
                </div>
              </motion.div>
            </Card3D>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
