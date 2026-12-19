'use client';

import Image from 'next/image';
import { useState } from 'react';
import { projects, scientists } from '@/lib/portfolio';
import { Arrow, CompetitionSources, Star } from './Marks';
import RenderLoop from './RenderLoop';

export function Projects({ video }: { video: boolean }) {
  const [active, select] = useState(0);
  return (
    <section className="chapter frame" id="projects">
      <div className="eyebrow"><Star /> 02 &nbsp;/&nbsp; Projects</div>
      <h2>Selected work<span>.</span></h2>
      <div className="work">
        <RenderLoop name={projects[Math.max(0, active)].animation} />
        <div>
          {projects.map((project, i) => (
            <article key={project.title}>
              <h3>
                <button aria-expanded={active === i} aria-controls={`project-${i}`}
                  onClick={() => select(active === i ? -1 : i)}>
                  <small className="mono">{String(i + 1).padStart(2, '0')}</small>{project.title}
                  <Arrow angle={active === i ? 90 : -45} />
                </button>
              </h3>
              <div id={`project-${i}`} hidden={active !== i} className="project-info">
                <div className="mono">{project.category}</div>
                {active === i && <RenderLoop name={project.animation} />}
                {project.description.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                <p>{project.outcome}</p>
                {project.sources && <CompetitionSources sources={project.sources} />}
                {project.links && <CompetitionSources sources={project.links} heading="Project links" />}
                {project.figures?.map(figure => (
                  <figure className={`evidence${figure.src.includes('orbitalis') ? ' conrad-mail' : ''}`} key={figure.src}>
                    <Image src={figure.src} alt={figure.alt} width={figure.width} height={figure.height} unoptimized />
                    <figcaption className="mono">{figure.caption}</figcaption>
                  </figure>
                ))}
                {project.video && video && active === i && (
                  <details onToggle={event => {
                    if (!event.currentTarget.open) event.currentTarget.querySelector('video')?.pause();
                  }}>
                    <summary>{project.video.label}</summary>
                    <video aria-label={project.video.aria} src={project.video.src} controls preload="none" playsInline />
                  </details>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Inspirations() {
  const [active, select] = useState(0);
  return (
    <section id="inspirations" className="chapter">
      <div className="frame">
        <div className="eyebrow"><Star /> 04 &nbsp;/&nbsp; Inspirations</div>
        <h2>My Mount Rushmore<span>.</span></h2>
      </div>
      <Image src="/space/scientists-monument.webp" width={2356} height={1104} unoptimized
        alt={`Mount Rushmore photomontage, from left: ${scientists.map(person => person.name).join(', ')}`} />
      <div className="frame">
        <div className="scientists" role="group" aria-label="Scientists who inspire me">
          {scientists.map(({ id, name }, i) => (
            <button key={id} aria-pressed={active === i} onClick={() => select(i)}>
              <Image src={`/space/${id}.webp`} width={48} height={48} alt="" unoptimized />
              {name}
            </button>
          ))}
        </div>
        <p aria-live="polite" key={scientists[active].id}>{scientists[active].note}</p>
      </div>
    </section>
  );
}
