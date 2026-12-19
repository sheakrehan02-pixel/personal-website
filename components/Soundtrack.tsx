'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const tracks = [
  { title: 'For Me', file: 'for-me' },
  { title: 'Dreamer', file: 'dreamer' },
  { title: 'Japan', file: 'japan' },
  { title: 'Cities', file: 'cities' },
];

function Skip({ previous = false }) {
  return (
    <svg aria-hidden="true" width="16" height="16" viewBox="0 0 18 18" fill="currentColor"
      style={{ transform: previous ? 'rotate(180deg)' : undefined }}>
      <path d="M3 3q0-1 1-.5L12 8v-5h2v12h-2v-5l-8 5.5q-1 .5-1-.5Z" />
    </svg>
  );
}

function time(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`;
}

export default function Soundtrack() {
  const audio = useRef<HTMLAudioElement>(null);
  const player = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [belowHero, setBelowHero] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setBelowHero(!entry.isIntersecting);
      if (!entry.isIntersecting) setOpen(false);
    });
    observer.observe(document.getElementById('home')!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    function dismiss(event: PointerEvent) {
      if (!player.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, [open]);

  function play(next: number) {
    const sound = audio.current!;
    const selected = (next + tracks.length) % tracks.length;
    setFailed(false);
    // Assign the source once, inside the user gesture. A second assignment
    // during React's render would interrupt play() on a track change.
    if (!sound.src || index !== selected || sound.error) {
      setIndex(selected);
      setElapsed(0);
      setDuration(0);
      sound.src = `/audio/${tracks[selected].file}.mp3`;
    }
    sound.play().catch(error => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }

  return (
    <div className={`soundtrack ${belowHero ? 'docked' : ''} ${playing ? 'playing' : ''}`}
      role="group" aria-label="Soundtrack" ref={player}
      onKeyDown={event => {
        if (event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}>
      <audio ref={audio} preload="none"
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
        onTimeUpdate={event => setElapsed(event.currentTarget.currentTime)}
        onLoadedMetadata={event => setDuration(event.currentTarget.duration)}
        onEnded={() => play(index + 1)} onError={() => setFailed(true)} />
      <button className="record" aria-expanded={open} aria-label={`Playlist: ${tracks[index].title} by Throttle`}
        onClick={() => setOpen(!open)} ref={toggle}>
        <Image src="/space/cover.webp" alt="" width={48} height={48} unoptimized />
        <span aria-live="polite">{tracks[index].title}<small>Throttle</small></span>
      </button>
      <div className="transport">
        <button onClick={() => play(index - 1)} aria-label="Previous track"><Skip previous /></button>
        <button onClick={() => playing ? audio.current?.pause() : play(index)}
          className="play" aria-label={playing ? 'Pause music' : 'Play music'}>
          <svg aria-hidden="true" width="19" height="19" viewBox="0 0 20 20" fill="currentColor">
            <path d={playing ? 'M5 3h3.5v14H5zM12 3h3.5v14H12z' : 'M6 3Q5 2.5 5 4v12q0 1.5 1 1L17 10.5q1-.5 0-1Z'} />
          </svg>
        </button>
        <button onClick={() => play(index + 1)} aria-label="Next track"><Skip /></button>
      </div>
      <button className="wave" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Track list and playback position">
        {[6, 12, 21, 14, 8, 15, 25, 17, 9, 19, 11, 6, 12, 18, 10].map((height, i) =>
          <span key={i} style={{ height, animationDelay: `${-i * 0.17}s` }} />)}
      </button>
      {open && (
        <div className="queue">
          <div className="mono">Soundtrack &nbsp; / &nbsp; Throttle</div>
          {tracks.map((track, i) => (
            <button key={track.file} aria-current={index === i} onClick={() => play(i)}>
              <small>0{i + 1}</small>{track.title}
              {index === i && <span>{playing ? 'Playing' : 'Selected'}</span>}
            </button>
          ))}
          <div className="seek">
            {time(elapsed)}
            <input aria-label="Playback position" type="range" max={duration} value={elapsed} step="0.1"
              disabled={!duration} onChange={event => {
                audio.current!.currentTime = event.target.valueAsNumber;
                setElapsed(event.target.valueAsNumber);
              }} />
            {time(duration)}
          </div>
        </div>
      )}
      {failed && <small role="alert">Playback failed. Select another track or retry.</small>}
    </div>
  );
}
