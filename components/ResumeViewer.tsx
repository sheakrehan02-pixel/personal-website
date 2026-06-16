'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Card3D from './3DCard';

type AnimationPhase = 
  | 'idle'
  | 'blackhole-opening'
  | 'blackhole-expanding'
  | 'sucking-in'
  | 'galaxy-travel'
  | 'star-fall'
  | 'bright-glow'
  | 'dimming'
  | 'fog-reveal'
  | 'fog-clearing'
  | 'complete';

export default function ResumeViewer() {
  const [showPortal, setShowPortal] = useState(false);
  const [phase, setPhase] = useState<AnimationPhase>('idle');
  const [mounted, setMounted] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleViewResume = () => {
    if (!mounted) return;
    setShowPortal(true);
    setPhase('blackhole-opening');
    
    // Phase 1: Black hole opening (1s)
    setTimeout(() => setPhase('blackhole-expanding'), 1000);
    
    // Phase 2: Black hole expanding (1.5s)
    setTimeout(() => setPhase('sucking-in'), 2500);
    
    // Phase 3: Sucking in (1s)
    setTimeout(() => setPhase('galaxy-travel'), 3500);
    
    // Phase 4: Galaxy travel (2s)
    setTimeout(() => setPhase('star-fall'), 5500);
    
    // Phase 5: Star fall (1.5s)
    setTimeout(() => setPhase('bright-glow'), 7000);
    
    // Phase 6: Bright glow (0.5s)
    setTimeout(() => setPhase('dimming'), 7500);
    
    // Phase 7: Dimming (1.5s)
    setTimeout(() => {
      setPhase('fog-reveal');
      router.push('/resume');
    }, 9000);
    
    // Phase 8: Fog reveal (1s)
    setTimeout(() => setPhase('fog-clearing'), 10000);
    
    // Phase 9: Fog clearing (2s)
    setTimeout(() => setPhase('complete'), 12000);
  };

  if (!mounted) {
    return null;
  }

  return (
    <>
      {/* View Resume Button */}
      <AnimatePresence>
        {!showPortal && (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="fixed bottom-8 left-8 z-[90] hidden md:block"
          >
            <Card3D intensity={15}>
              <motion.button
                onClick={handleViewResume}
                type="button"
                className="glass border border-white/10 rounded-2xl px-8 py-4 text-foreground font-mono text-sm uppercase tracking-widest hover:border-dusty-rose/50 transition-colors relative overflow-hidden group cursor-pointer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-dusty-rose/20 via-purple-gray/20 to-dusty-rose/20"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                />
                <span className="relative z-10 flex items-center gap-3 pointer-events-none">
                  View Resume
                  <motion.span
                    animate={{ rotate: 360, x: [0, 5, 0] }}
                    transition={{
                      rotate: { duration: 2, repeat: Infinity, ease: 'linear' },
                      x: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
                    }}
                    className="inline-block text-lg"
                  >
                    ⮡
                  </motion.span>
                </span>
              </motion.button>
            </Card3D>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cinematic Animation Sequence */}
      <AnimatePresence>
        {showPortal && (
          <motion.div
            className="fixed inset-0 z-[10000] pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Black Hole Phases */}
            {(phase === 'blackhole-opening' || phase === 'blackhole-expanding' || phase === 'sucking-in') && (
              <BlackHoleAnimation phase={phase} />
            )}

            {/* Galaxy Travel Phase */}
            {phase === 'galaxy-travel' && (
              <GalaxyTravelAnimation />
            )}

            {/* Star Fall Phase */}
            {phase === 'star-fall' && (
              <StarFallAnimation />
            )}

            {/* Bright Glow Phase */}
            {phase === 'bright-glow' && (
              <BrightGlowAnimation />
            )}

            {/* Dimming Phase */}
            {phase === 'dimming' && (
              <DimmingAnimation />
            )}

            {/* Fog Phases (handled on resume page) */}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function BlackHoleAnimation({ phase }: { phase: string }) {
  const size = phase === 'blackhole-opening' ? 200 : phase === 'blackhole-expanding' ? 800 : 2000;
  const diskSize = phase === 'blackhole-opening' ? 300 : phase === 'blackhole-expanding' ? 1200 : 3000;

  return (
    <div className="absolute inset-0 bg-black flex items-center justify-center">
      {/* Black hole center */}
      <motion.div
        className="absolute rounded-full bg-black"
        initial={phase === 'blackhole-opening' ? { width: 0, height: 0 } : false}
        animate={{
          width: `${size}px`,
          height: `${size}px`,
          scale: phase === 'sucking-in' ? [1, 1.5, 2] : 1,
        }}
        transition={{
          duration: phase === 'sucking-in' ? 1 : phase === 'blackhole-expanding' ? 1.5 : 1,
          ease: phase === 'sucking-in' ? 'easeIn' : 'easeOut',
        }}
        style={{
          boxShadow: '0 0 200px rgba(0, 0, 0, 1), inset 0 0 100px rgba(0, 0, 0, 1)',
        }}
      />
      
      {/* Accretion disk */}
      <motion.div
        className="absolute rounded-full border-4 border-orange-500/50"
        initial={phase === 'blackhole-opening' ? { width: 0, height: 0 } : false}
        animate={{
          width: `${diskSize}px`,
          height: `${diskSize}px`,
          rotate: phase === 'sucking-in' ? [0, 720] : [0, 360],
        }}
        transition={{
          duration: phase === 'sucking-in' ? 0.5 : 2,
          repeat: phase === 'sucking-in' ? Infinity : 0,
          ease: 'linear',
        }}
        style={{
          filter: 'blur(2px)',
        }}
      />
      
      {/* Light distortion rings */}
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-white/20"
          initial={phase === 'blackhole-opening' ? { width: 0, height: 0 } : false}
          animate={{
            width: `${size + (i * 200)}px`,
            height: `${size + (i * 200)}px`,
            opacity: phase === 'sucking-in' ? [0.5, 0, 0] : [0.3, 0.1, 0.3],
          }}
          transition={{
            duration: 1 + i * 0.2,
            repeat: phase === 'sucking-in' ? 0 : Infinity,
          }}
        />
      ))}
      
      {/* Sucking in effect */}
      {phase === 'sucking-in' && (
        <motion.div
          className="absolute inset-0 bg-black"
          animate={{
            scale: [1, 0.3, 0],
            opacity: [1, 0.8, 0],
          }}
          transition={{
            duration: 1,
            ease: 'easeIn',
          }}
        />
      )}
    </div>
  );
}

function GalaxyTravelAnimation() {
  const [dimensions, setDimensions] = useState<{ width: number; height: number }>({ width: 1920, height: 1080 });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setDimensions({ width: window.innerWidth, height: window.innerHeight });
    }
  }, []);

  const stars = useMemo(() => Array.from({ length: 200 }).map(() => ({
    left: `${Math.random() * 100}%`,
    top: `${Math.random() * 100}%`,
    delay: Math.random() * 2,
    duration: 1 + Math.random() * 1,
  })), []);

  const speedLines = useMemo(() => Array.from({ length: 20 }).map((_, i) => ({
    left: `${i * 5}%`,
    delay: i * 0.05,
  })), []);

  return (
    <motion.div
      className="absolute inset-0 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Stars streaming by */}
      {stars.map((star, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-white"
          style={{
            left: star.left,
            top: star.top,
          }}
          animate={{
            x: [0, dimensions.width * 2],
            y: [0, dimensions.height * 2],
            opacity: [0, 1, 1, 0],
            scale: [0, 1, 1, 0],
          }}
          transition={{
            duration: star.duration,
            delay: star.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
      
      {/* Galaxy spiral */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        animate={{
          rotate: 360,
          scale: [1, 1.5, 1],
        }}
        transition={{
          rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
          scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
        }}
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-white/60"
            style={{
              left: '50%',
              top: '50%',
              transform: `translate(-50%, -50%) rotate(${i * 7.2}deg) translateY(${50 + i * 10}px)`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              delay: i * 0.1,
              repeat: Infinity,
            }}
          />
        ))}
      </motion.div>
      
      {/* Speed lines */}
      {speedLines.map((line, i) => (
        <motion.div
          key={i}
          className="absolute w-px h-full bg-gradient-to-b from-transparent via-white/40 to-transparent"
          style={{
            left: line.left,
          }}
          animate={{
            x: [0, dimensions.width],
            opacity: [0, 0.5, 0],
          }}
          transition={{
            duration: 0.5,
            delay: line.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}
    </motion.div>
  );
}

function StarFallAnimation() {
  return (
    <motion.div
      className="absolute inset-0 bg-black"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Falling towards star */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        animate={{
          scale: [0.5, 2, 5],
          opacity: [0.3, 1, 1],
        }}
        transition={{
          duration: 1.5,
          ease: 'easeIn',
        }}
      >
        {/* Star core */}
        <motion.div
          className="absolute rounded-full bg-yellow-400"
          style={{
            width: '200px',
            height: '200px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            boxShadow: '0 0 200px rgba(255, 255, 0, 0.8), 0 0 400px rgba(255, 200, 0, 0.6)',
          }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.8, 1, 0.8],
          }}
          transition={{
            duration: 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Star corona */}
        <motion.div
          className="absolute rounded-full bg-orange-400"
          style={{
            width: '300px',
            height: '300px',
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            filter: 'blur(20px)',
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 0.9, 0.6],
          }}
          transition={{
            duration: 0.7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </motion.div>
      
      {/* Heat waves */}
      {Array.from({ length: 10 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full border border-yellow-400/30"
          style={{
            width: `${300 + i * 100}px`,
            height: `${300 + i * 100}px`,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
          }}
          animate={{
            scale: [1, 1.5],
            opacity: [0.5, 0],
          }}
          transition={{
            duration: 1,
            delay: i * 0.1,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}
    </motion.div>
  );
}

function BrightGlowAnimation() {
  return (
    <motion.div
      className="absolute inset-0 bg-white"
      initial={{ opacity: 0 }}
      animate={{
        opacity: [0, 1, 1],
      }}
      transition={{
        duration: 0.5,
        ease: 'easeIn',
      }}
      style={{
        boxShadow: 'inset 0 0 500px rgba(255, 255, 255, 1)',
      }}
    />
  );
}

function DimmingAnimation() {
  return (
    <motion.div
      className="absolute inset-0 bg-white"
      animate={{
        opacity: [1, 0.3, 0],
      }}
      transition={{
        duration: 1.5,
        ease: 'easeOut',
      }}
    />
  );
}
