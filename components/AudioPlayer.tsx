'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card3D from './3DCard';

interface Song {
  title: string;
  artist: string;
  producer?: string;
  src: string;
}

const songs: Song[] = [
  {
    title: 'Background',
    artist: 'Ambient',
    src: '/audio/background.mp3',
  },
  {
    title: 'Meaningful Love',
    artist: 'Instrumental',
    src: '/audio/meaningful love (instrumental).mp3',
  },
  {
    title: 'STARS',
    artist: 'JID Type Beat',
    producer: 'Credit: producer curry',
    src: '/audio/FREE JID TYPE BEAT - STARS  FREE JID THE FOREVER STORY TYPE BEAT 2022.mp3 Credit producer curry.mp3',
  },
  {
    title: 'Drake Instrumental',
    artist: 'Hip-Hop',
    src: '/audio/drake-instrumental.mp3',
  },
];

export default function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [showDetails, setShowDetails] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSong = songs[currentSongIndex];

  // Initialize audio and handle loading
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.3;
    
    // Load the new source when song changes
    const handleLoadedData = () => {
      setDuration(audio.duration || 0);
    };

    const handleCanPlay = () => {
      setDuration(audio.duration || 0);
    };

    const handleError = () => {
      console.warn('Audio loading error:', audio.error);
      setIsPlaying(false);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration || 0);
    };

    audio.addEventListener('loadeddata', handleLoadedData);
    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('error', handleError);
    
    // Reset and load new source
    audio.pause();
    audio.load();

    return () => {
      audio.removeEventListener('loadeddata', handleLoadedData);
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('error', handleError);
    };
  }, [currentSongIndex]);

  // Handle play/pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      // Wait for audio to be ready
      const playAudio = async () => {
        try {
          if (audio.readyState < 2) {
            await new Promise((resolve) => {
              const handleCanPlay = () => {
                audio.removeEventListener('canplay', handleCanPlay);
                resolve(true);
              };
              audio.addEventListener('canplay', handleCanPlay);
            });
          }
          await audio.play();
        } catch (error) {
          console.warn('Audio play failed:', error);
          setIsPlaying(false);
        }
      };
      playAudio();
    } else {
      audio.pause();
    }
  }, [isPlaying]);

  // Update time and duration
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration || 0);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('durationchange', updateDuration);
    audio.addEventListener('loadedmetadata', updateDuration);

    // Set initial duration
    if (audio.duration) {
      setDuration(audio.duration);
    }

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('durationchange', updateDuration);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      if (isPlaying) {
        audio.pause();
        setIsPlaying(false);
      } else {
        // Ensure audio is loaded before playing
        if (audio.readyState < 2) {
          await audio.load();
        }
        await audio.play();
        setIsPlaying(true);
      }
    } catch (error) {
      console.warn('Failed to toggle play:', error);
      setIsPlaying(false);
    }
  };

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    // Don't auto-play, let user click play button
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    // Don't auto-play, let user click play button
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-8 right-8 z-[150] hidden md:block" style={{ pointerEvents: 'auto' }}>
      <audio
        ref={audioRef}
        src={currentSong.src}
        loop={false}
        preload="auto"
        onEnded={nextSong}
      />
      
      <Card3D intensity={8}>
        <motion.div
          className="glass border border-white/10 rounded-2xl p-4 min-w-[300px]"
          onMouseEnter={() => setShowDetails(true)}
          onMouseLeave={() => setShowDetails(false)}
        >
          {/* Song info */}
          <AnimatePresence>
            {showDetails && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-3 overflow-hidden"
              >
                <h4 className="text-sm font-semibold text-foreground mb-1">
                  {currentSong.title}
                </h4>
                <p className="text-xs text-foreground/60 font-mono">
                  {currentSong.artist}
                  {currentSong.producer && (
                    <>
                      <br />
                      <span className="text-dusty-rose">{currentSong.producer}</span>
                    </>
                  )}
                </p>
                {/* Progress bar */}
                <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-dusty-rose to-purple-gray"
                    style={{
                      width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%`,
                    }}
                    transition={{ duration: 0.1 }}
                  />
                </div>
                <div className="flex justify-between text-xs text-foreground/40 mt-1 font-mono">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between gap-3">
            <motion.button
              onClick={prevSong}
              className="text-foreground/60 hover:text-foreground transition-colors text-sm p-2 rounded-lg hover:bg-white/5"
              whileHover={{ scale: 1.1, rotate: -90 }}
              whileTap={{ scale: 0.9 }}
            >
              ⮠
            </motion.button>
            
            <motion.button
              onClick={togglePlay}
              className="text-foreground hover:text-dusty-rose transition-colors text-2xl p-3 rounded-full bg-white/5 hover:bg-white/10"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isPlaying ? '⏸' : '▶'}
            </motion.button>
            
            <motion.button
              onClick={nextSong}
              className="text-foreground/60 hover:text-foreground transition-colors text-sm p-2 rounded-lg hover:bg-white/5"
              whileHover={{ scale: 1.1, rotate: 90 }}
              whileTap={{ scale: 0.9 }}
            >
              ⮡
            </motion.button>
          </div>

          {/* Song list indicator */}
          <div className="flex gap-1 justify-center mt-3">
            {songs.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => {
                  setCurrentSongIndex(index);
                  // Don't auto-play, let user click play button
                }}
                className={`h-1 rounded-full transition-all ${
                  index === currentSongIndex ? 'bg-dusty-rose w-6' : 'bg-white/20 w-1 hover:bg-white/40'
                }`}
                whileHover={{ scaleY: 2 }}
              />
            ))}
          </div>
        </motion.div>
      </Card3D>
    </div>
  );
}
