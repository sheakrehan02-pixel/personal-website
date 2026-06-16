'use client';

import { useState, useEffect } from 'react';
import EntryOverlay from '@/components/EntryOverlay';
import Navigation from '@/components/Navigation';
import SectionTransition from '@/components/SectionTransition';
import SectionPortal from '@/components/SectionPortal';
import SectionDivider from '@/components/SectionDivider';
import Hero from '@/components/sections/Hero';
import Identity from '@/components/sections/Identity';
import Projects from '@/components/sections/Projects';
import ResearchExperience from '@/components/sections/ResearchExperience';
import Research from '@/components/sections/Research';
import Experience from '@/components/sections/Experience';
import Education from '@/components/sections/Education';
import Extracurricular from '@/components/sections/Extracurricular';
import Skills from '@/components/sections/Skills';
import FutureGoals from '@/components/sections/FutureGoals';
import MediaGallery from '@/components/sections/MediaGallery';
import MediaShowcase from '@/components/sections/MediaShowcase';
import Contact from '@/components/sections/Contact';
import EndPage from '@/components/sections/EndPage';

export default function Home() {
  const [hasEntered, setHasEntered] = useState(false);

  const handleEnter = () => {
    setHasEntered(true);
  };

  return (
    <>
      {!hasEntered && <EntryOverlay onEnter={handleEnter} />}
      <main 
        className="relative min-h-screen bg-background"
        style={{
          opacity: hasEntered ? 1 : 0,
          pointerEvents: hasEntered ? 'auto' : 'none',
          transition: 'opacity 0.5s ease-in-out',
        }}
      >
        <Navigation />
        <Hero />
        
        <SectionDivider variant="wave" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="identity">
            <Identity />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="portal" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="projects">
            <Projects />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="geometric" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="research-experience">
            <ResearchExperience />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="wave" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="research">
            <Research />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="portal" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="experience">
            <Experience />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="geometric" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="education">
            <Education />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="wave" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="extracurricular">
            <Extracurricular />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="portal" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="skills">
            <Skills />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="geometric" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="future-goals">
            <FutureGoals />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="wave" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="media-gallery">
            <MediaGallery />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="portal" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="media-showcase">
            <MediaShowcase />
          </SectionPortal>
        </SectionTransition>
        
        <SectionDivider variant="gradient" direction="down" />
        <SectionTransition>
          <SectionPortal sectionId="contact">
            <Contact />
          </SectionPortal>
        </SectionTransition>

        {/* End page with rocket animation */}
        <EndPage />
      </main>
    </>
  );
}
