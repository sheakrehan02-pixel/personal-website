'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Card3D from '@/components/3DCard';

const showcaseItems = [
  {
    id: '1',
    title: 'Conrad Challenge Video',
    description: 'Final presentation video for the Conrad Challenge Innovation Stage showcasing BlindAid smart mobility cane development and impact.',
    media: {
      type: 'video',
      src: '/media/conrad-video.mp4',
    },
    link: 'https://blindaid.world',
    tags: ['Conrad Challenge', 'BlindAid', 'Presentation'],
  },
];

export default function MediaShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <motion.section
      ref={containerRef}
      id="showcase"
      className="relative py-32 px-4 bg-background min-h-screen overflow-hidden"
      style={{ opacity }}
    >
      {/* Depth background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-0 w-1/3 h-1/2 bg-gradient-to-r from-dusty-rose/5 to-transparent" />
        <div className="absolute bottom-1/4 right-0 w-1/3 h-1/2 bg-gradient-to-l from-purple-gray/5 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <h2 className="text-7xl md:text-9xl font-bold mb-8 text-foreground tracking-tight">
            Media Showcase
          </h2>
          <p className="text-lg md:text-xl text-foreground/60 max-w-3xl mx-auto leading-relaxed">
            Immersive visual presentations of projects, research, and creative work with interactive media elements.
          </p>
        </motion.div>

        <div className="space-y-32">
          {showcaseItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="relative"
            >
              <Card3D intensity={8}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
                  {/* Decorative corner elements */}
                  <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-dusty-rose/20" />
                  <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-purple-gray/20" />
                  
                  <div className="relative group">
                    <div className="relative aspect-video rounded-lg overflow-hidden bg-graphite border border-white/10">
                      {item.media.type === 'video' && (
                        <video
                          src={item.media.src}
                          className="w-full h-full object-cover"
                          controls
                          muted
                          loop
                        />
                      )}
                    </div>
                  </div>
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-4xl font-bold mb-4 text-foreground">
                        {item.title}
                      </h3>
                      <p className="text-lg text-foreground/70 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    {item.tags && (
                      <div className="flex flex-wrap gap-2">
                        {item.tags.map((tag, i) => (
                          <motion.span
                            key={i}
                            className="px-3 py-1 text-xs font-mono text-dusty-rose bg-dusty-rose/10 border border-dusty-rose/30 rounded-full"
                            whileHover={{ scale: 1.1, y: -2 }}
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </div>
                    )}
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-dusty-rose hover:underline font-mono text-sm"
                      >
                        View Project →
                      </a>
                    )}
                  </div>
                </div>
              </Card3D>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
