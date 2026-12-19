'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Arrow } from './Marks';

const scenes = [
  { name: 'Event Horizon', image: 'event-horizon', alt: 'Atlantis approaching an illustrated black hole with a brilliant accretion disk' },
  { name: 'Hubble', image: 'hubble', alt: 'Hubble Space Telescope photographed from Atlantis, NASA, 2009' },
  { name: 'Lunar Orbit', image: 'eagle', alt: 'Apollo 11’s Eagle above the Moon, with Earth in the distance, NASA, 1969' },
];

export default function Observatory() {
  const [index, setIndex] = useState(0);
  const current = scenes[index];
  const change = (delta: number) => setIndex(old => (old + delta + scenes.length) % scenes.length);

  return (
    <>
      <div className="sky"
        onPointerMove={event => {
          if (event.pointerType !== 'mouse') return;
          const style = event.currentTarget.style;
          style.setProperty('--x', `${(event.clientX / innerWidth - 0.5) * 18}px`);
          style.setProperty('--y', `${(event.clientY / innerHeight - 0.5) * 16}px`);
        }}>
        <div key={current.image} className={`scene ${current.image}`}>
          <div className="parallax">
            <div className="space-photo">
              <Image src={`/space/${current.image}.webp`} alt={current.alt} fill
                unoptimized priority={index === 0} />
              {index === 0 && <div className="corona" />}
            </div>
          </div>
          {index === 0 && (
            <div className="flyby">
              <Image src="/space/atlantis.webp" width={240} height={400} alt="" unoptimized priority />
            </div>
          )}
        </div>
      </div>
      <div className="scene-controls" role="group" aria-label="Space scenes">
        <div aria-live="polite" aria-atomic="true" className="scene-title">
          <span className="mono">Scene &nbsp;0{index + 1} <i>/</i> 0{scenes.length}</span>
          <span>{current.name}</span>
        </div>
        <button className="circle" aria-label="Previous scene" onClick={() => change(-1)}><Arrow angle={180} /></button>
        <button className="circle" aria-label="Next scene" onClick={() => change(1)}><Arrow /></button>
      </div>
    </>
  );
}
