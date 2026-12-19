'use client';

import Image from 'next/image';
import { useState } from 'react';
import { achievements, activities, experiences, goals, skillCategories } from '@/lib/portfolio';
import { Arrow, CompetitionSources, Star } from './Marks';

type Entry = {
  title: string;
  date?: string;
  result?: string;
  description: string;
  sources?: { label: string; href: string }[];
};

type Category = {
  name: string;
  photo: string;
  caption: string;
  metric: string;
  label: string;
  entries: Entry[];
};

const placements = experiences.filter(item => item.hours !== undefined && item.title !== 'Lifted Hospice');
const hours = placements.reduce((sum, item) => sum + (item.hours ?? 0), 0);

const categories: Category[] = [
  {
    name: 'Honors & awards',
    photo: 'KSC-00pp1806',
    caption: 'Endeavour liftoff',
    metric: '96',
    label: 'AMC 12A score · AIME qualifier',
    entries: achievements.map(item => ({ ...item, date: item.subtitle })),
  },
  {
    name: 'Clinical',
    photo: 'iss061e058345',
    caption: 'Andrew Morgan on a spacewalk',
    metric: `${hours}${placements.some(item => item.ongoing) ? '+' : ''}`,
    label: `Shadowing hours across ${placements.length} placements`,
    entries: experiences.map(item => ({
      ...item,
      result: item.result
        ?? (item.hours
          ? `${item.location} · ${item.hours}${item.ongoing ? '+' : ''} hours${item.title === 'Lifted Hospice' ? '' : ' shadowing'}`
          : `${item.location} · Volunteer`),
    })),
  },
  {
    name: 'Activities',
    photo: 'iss022e068631',
    caption: 'Guitar in the ISS Cupola',
    metric: '5',
    label: 'Clubs, debate, and scientific communication',
    entries: activities.map(item => ({ ...item, date: item.period, result: item.role })),
  },
  {
    name: 'Skills',
    photo: 'iss038e013587',
    caption: 'ISS Cupola',
    metric: `${skillCategories.length}`,
    label: 'Skill areas',
    entries: skillCategories.map(item => ({
      title: item.title,
      description: item.skills.join('  /  '),
    })),
  },
  {
    name: 'Goals',
    photo: 'art002e021278',
    caption: 'Earthset from Orion',
    metric: `${goals.length}`,
    label: 'Intellectual interests',
    entries: goals,
  },
];

export default function Experience() {
  const [selected, setSelected] = useState(categories[0]);
  return (
    <section className="chapter frame" id="experience">
      <div className="eyebrow"><Star /> 03 &nbsp;/&nbsp; Background</div>
      <h2>Experience<span>.</span></h2>
      <div className="filters" role="group" aria-label="Experience category">
        {categories.map(category => (
          <button key={category.name} aria-pressed={selected === category}
            aria-controls="experience-panel" onClick={() => setSelected(category)}>
            {category.name}
          </button>
        ))}
      </div>
      <div className="experience-panel" id="experience-panel" key={selected.name}>
        <figure className="mission">
          <div className="mission-image">
            <Image src={`/space/${selected.photo}.webp`} alt="" unoptimized fill />
          </div>
          <figcaption>
            <div className="mission-stat">
              <strong>{selected.metric}</strong>
              {selected.label}
            </div>
            <a className="mono" href={`https://images.nasa.gov/details/${selected.photo}`}
              target="_blank" rel="noopener noreferrer">
              NASA &nbsp;/&nbsp; {selected.caption} <Arrow angle={-45} size={15} />
            </a>
          </figcaption>
        </figure>
        <div className="entries">
          {selected.entries.map((entry, index) => (
            <details key={entry.title} open={index === 0}>
              <summary>
                <span className="entry-name">{entry.title}</span>
                {entry.date && <span className="entry-date mono">{entry.date}</span>}
                {entry.result && <span className="entry-result">{entry.result}</span>}
              </summary>
              <div className="entry-copy">
                <p>{entry.description}</p>
                {entry.sources && <CompetitionSources sources={entry.sources} heading={selected.name === 'Honors & awards' ? 'Competition figures' : 'Supporting evidence'} />}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
