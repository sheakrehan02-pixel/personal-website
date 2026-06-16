'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import Card3D from '@/components/3DCard';

export default function ResumePage() {
  const router = useRouter();
  const [showContent, setShowContent] = useState(false);
  const [fogCleared, setFogCleared] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [phase, setPhase] = useState<'fog-reveal' | 'fog-clearing' | 'complete'>('fog-reveal');

  useEffect(() => {
    // Phase 8: Fog reveal (1s) - starts immediately when page loads
    setTimeout(() => {
      setPhase('fog-clearing');
      setFogCleared(true);
    }, 1000);
    
    // Phase 9: Fog clearing (2s)
    setTimeout(() => {
      setPhase('complete');
      setShowContent(true);
    }, 3000);
  }, []);

  const handleBack = () => {
    setIsExiting(true);
    setTimeout(() => {
      router.push('/');
    }, 2000);
  };

  // Memoize fog layers
  const fogLayers = useMemo(() => Array.from({ length: 8 }).map((_, i) => ({
    leftOffset: (i % 2 === 0 ? 1 : -1) * 10,
    topOffset: (i % 3 === 0 ? 1 : -1) * 15,
    xOffset: (Math.random() - 0.5) * 100,
    yOffset: (Math.random() - 0.5) * 100,
    delayX: 3 + i * 0.5,
    delayY: 4 + i * 0.3,
  })), []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Fog Animation - Phases 8 & 9 */}
      <AnimatePresence>
        {(phase === 'fog-reveal' || phase === 'fog-clearing') && (
          <div className="absolute inset-0 bg-background z-40">
            {/* Fog layers */}
            {fogLayers.map((fog, i) => (
              <motion.div
                key={i}
                className="absolute inset-0"
                style={{
                  background: `radial-gradient(circle at ${50 + fog.leftOffset}% ${50 + fog.topOffset}%, rgba(255, 255, 255, ${phase === 'fog-reveal' ? 0.8 : phase === 'fog-clearing' ? 0.4 - i * 0.05 : 0}) 0%, transparent 70%)`,
                  filter: 'blur(60px)',
                }}
                animate={{
                  opacity: phase === 'fog-reveal' 
                    ? [0, 0.8] 
                    : phase === 'fog-clearing' 
                    ? [0.8, 0] 
                    : 0,
                  x: [0, fog.xOffset],
                  y: [0, fog.yOffset],
                }}
                transition={{
                  opacity: {
                    duration: phase === 'fog-reveal' ? 1 : 2,
                    ease: 'easeInOut',
                  },
                  x: {
                    duration: fog.delayX,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  y: {
                    duration: fog.delayY,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Exit portal animation */}
      <AnimatePresence>
        {isExiting && (
          <motion.div
            initial={{ scale: 3, opacity: 0 }}
            animate={{ 
              scale: [3, 1.5, 0],
              opacity: [0, 1, 0],
            }}
            transition={{ 
              duration: 2,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="fixed inset-0 z-[10000] pointer-events-none"
          >
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              {[...Array(8)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute rounded-full border-4"
                  style={{
                    width: `${400 + i * 150}px`,
                    height: `${400 + i * 150}px`,
                    borderColor: `rgba(${i % 2 === 0 ? '199, 167, 167' : '110, 106, 122'}, ${0.8 - i * 0.08})`,
                    left: '50%',
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                  }}
                  animate={{
                    scale: [2, 1.5, 0],
                    rotate: -360 * (i % 2 === 0 ? 1 : -1) * 2,
                    opacity: [1, 0.5, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: i * 0.1,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Resume content */}
      <AnimatePresence>
        {showContent && !isExiting && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-20 box-border safe-area-insets"
          >
            {/* Back button - centered on mobile */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex justify-center sm:justify-start mb-8 sm:mb-10 md:mb-12"
            >
              <Card3D intensity={12}>
                <motion.button
                  onClick={handleBack}
                  className="glass border border-white/10 rounded-xl px-6 py-3 text-foreground font-mono text-sm uppercase tracking-widest hover:border-dusty-rose/50 transition-colors relative overflow-hidden group"
                  whileHover={{ scale: 1.05, x: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-dusty-rose/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '0%' }}
                    transition={{ duration: 0.3 }}
                  />
                  <span className="relative z-10 flex items-center gap-2">
                    <motion.span
                      animate={{ x: [-5, 0, -5] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      ⮠
                    </motion.span>
                    Back to Site
                  </span>
                </motion.button>
              </Card3D>
            </motion.div>

            {/* Resume content */}
            <Card3D intensity={10}>
              <div className="glass border border-white/10 rounded-2xl p-6 sm:p-8 md:p-10 lg:p-12 space-y-8 sm:space-y-10 md:space-y-12">
                {/* Header - centered */}
                <div className="border-b border-white/10 pb-6 sm:pb-8 text-center">
                  <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4 text-foreground">Rehan Sheak</h1>
                  <p className="text-foreground/70 text-sm sm:text-base md:text-lg break-words">
                    sheak.rehan02@gmail.com — 469–268–6363 — Frisco, Texas
                  </p>
                </div>

                {/* Profile */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Profile</h2>
                  <p className="text-foreground/80 leading-relaxed text-sm sm:text-base">
                    Aspiring physician, researcher, and innovator with deep interests in cardiology, biomedical engineering, and artificial intelligence in healthcare. Driven by translating rigorous science into real-world medical impact, with hands-on exposure to clinical environments, independent biomedical research, and technology-driven health initiatives. Committed to advancing ethical, patient-centered medicine through interdisciplinary problem-solving, leadership, and service.
                  </p>
                </div>

                {/* Education */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Education</h2>
                  <p className="text-base sm:text-lg text-foreground/90">Centennial High School, Frisco, Texas</p>
                  <p className="text-sm text-foreground/60 mt-2">2024 – Present</p>
                  <p className="text-sm text-foreground/60">Unweighted GPA: 4.0 / 4.0</p>
                  <p className="text-sm text-foreground/60">Weighted GPA: 5.309 / 6.0</p>
                  <p className="text-sm text-foreground/60">Class Rank: 18 / 476 (Top 4%)</p>
                </div>

                {/* Honors & Awards */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Honors & Awards</h2>
                  <p className="text-sm text-foreground/60 mb-4 font-mono">2024 – Present</p>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Conrad Challenge — Innovation Stage Qualifier (2025, 2026)</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Selected twice to the Innovation Stage, placing among the top international submissions for designing an assistive healthcare technology evaluated by scientists, engineers, and industry professionals.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Dallas Science & Engineering Fair Qualifier (2025, 2026)</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Qualified with independent research in AI-driven biomedical prediction systems and biomaterials engineering for wildfire-resilient infrastructure.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Hebron & The Colony Debate Tournament Semifinalist (2025)</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Advanced to semifinal rounds in highly competitive regional tournaments through rigorous evidence-based argumentation and analytical reasoning.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Business Professionals of America — Regional Competitor (2025)</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Competed in professional-level business and leadership events emphasizing communication, analytical problem solving, and teamwork.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">National USA Biology Bowl Participant (2025)</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Competed at the national level in the USA Biology Bowl, a rigorous biology quiz-bowl–style competition drawing high school teams from across the United States and internationally. Tested advanced knowledge in molecular biology, genetics, physiology, ecology, and biochemistry through multiple rounds of intense competition requiring deep conceptual understanding and rapid analytical reasoning, demonstrating sustained academic excellence in the life sciences within a national field of motivated peers.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Certifications */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Certifications</h2>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">CPR Certification</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Certified in cardiopulmonary resuscitation and emergency response procedures, prepared to respond effectively in cardiac and respiratory emergencies.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">First Aid Certification</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Trained in essential emergency medical care, injury response, and basic clinical stabilization techniques for acute medical situations.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">AED Certification</h3>
                      <p className="mt-2 text-foreground/80 leading-relaxed">
                        Certified in automated external defibrillator usage and cardiac emergency intervention protocols for life-threatening arrhythmias.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Clinical Experience */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Clinical Experience</h2>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Shadowing Student — Natural Pediatrics</h3>
                      <p className="text-sm text-foreground/60 mt-1">Plano, Texas — June 2025 (8 hours)</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Observed pediatric consultations involving preventive care, diagnostics, and longitudinal treatment planning in outpatient settings.</li>
                        <li>Gained exposure to physician–patient communication and clinical decision-making in family-centered care environments.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Shadowing Student — Asthma and Allergy Center</h3>
                      <p className="text-sm text-foreground/60 mt-1">Frisco, Texas — June 2026 – Present (4+ hours)</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Shadowing Dr. Anil Nanda, board-certified allergist and immunologist, in a high-volume outpatient specialty clinic.</li>
                        <li>Observed diagnostic allergy testing, asthma management, immunotherapy protocols, and chronic disease treatment strategies.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Shadowing Student — SSM Health Rehabilitation Hospital</h3>
                      <p className="text-sm text-foreground/60 mt-1">Bridgeton, Missouri — March 2024 (20 hours)</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Observed multidisciplinary inpatient rehabilitation care for neurological and musculoskeletal conditions.</li>
                        <li>Gained insight into coordinated long-term recovery planning across physicians, therapists, and care teams.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Shadowing Student — Dental Hub (Dr. Chakrapani)</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 (8 hours)</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Observed clinical dental procedures, patient diagnostics, and outpatient oral healthcare workflows.</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Medical Service & Volunteering */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Medical Service & Volunteering</h2>
                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Volunteer — Community Medical Camp</h3>
                    <p className="text-sm text-foreground/60 mt-1">India — 2024</p>
                    <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                      <li>Supported physicians in patient intake, translation, and clinical assistance during a large-scale outreach serving underserved populations.</li>
                      <li>Gained firsthand exposure to resource-limited healthcare delivery and community medicine.</li>
                      <li>Service recognized through local newspaper coverage highlighting the initiative&apos;s community impact.</li>
                    </ul>
                  </div>
                </div>

                {/* Research Experience */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Research Experience</h2>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Independent Researcher — AI for Alzheimer&apos;s Disease Prediction</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 – Present</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Conducted independent biomedical research exploring machine learning approaches for early Alzheimer&apos;s disease prediction using blood–brain barrier biomarkers.</li>
                        <li>Performed interdisciplinary literature review across neuroscience, neurology, and computational biology to identify clinically relevant predictors of disease progression.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Provolve — Founder & Lead Author</h3>
                      <p className="text-sm text-foreground/60 mt-1">Present — provolve.net</p>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Founded a science communication platform translating complex biomedical research into accessible, publication-style analyses. Author long-form content synthesizing peer-reviewed literature across medicine, biotechnology, neuroscience, and public health, bridging the gap between academic medicine and public understanding through rigorous, evidence-based writing.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Research-Driven Documentary YouTube Channel</h3>
                      <p className="text-sm text-foreground/60 mt-1">Creator — Present</p>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Produce documentary-style scientific content exploring medical breakthroughs and emerging technologies. Conduct independent research using peer-reviewed sources to ensure scientific rigor and accuracy, presenting evidence-based reasoning through long-form visual storytelling.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Engineering & Innovation Projects */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Engineering & Innovation Projects</h2>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">BlindAid — Smart Mobility Cane (Conrad Challenge Project)</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 – 2025 — blindaid.world</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Co-developed an assistive mobility system designed to enhance navigation, safety, and independence for visually impaired individuals.</li>
                        <li>Advanced to the Conrad Challenge Innovation Stage, presenting to panels of scientists, engineers, and industry judges.</li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">App Development — AI for Education & Creativity</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 – Present</p>
                      <ul className="mt-3 space-y-2 text-foreground/80 leading-relaxed list-disc list-inside">
                        <li>Developed AI-powered software tools focused on education, creativity, and responsible technology use.</li>
                        <li>Includes an academic integrity system using computer-vision analysis and a creative music generation platform.</li>
                        <li>In-progress web demos: AI Academic Integrity App — Music App</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Extracurricular Activities */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Extracurricular Activities</h2>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Biology & Research Club — Member</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 – Present</p>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Engage in advanced biological discussions spanning genetics, physiology, and biotechnology with emphasis on competition preparation, including the International Biology Olympiad and USA Biology Bowl.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">USA Biology Bowl — Participant</h3>
                      <p className="text-sm text-foreground/60 mt-1">2025 – Present</p>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Compete in national-level biology competition covering advanced topics in molecular biology, genetics, ecology, and physiology, developing deep conceptual mastery and rapid analytical reasoning under competitive conditions.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Debate & Speech — Extemporaneous Speaking</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 – Present</p>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Dedicated 200+ hours to analyzing and presenting arguments on global scientific, political, and economic issues. Competed in regional tournaments requiring rapid synthesis of evidence-based arguments under timed conditions.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Music Production</h3>
                      <p className="text-sm text-foreground/60 mt-1">2024 – Present</p>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Produced 20+ original instrumental tracks across hip-hop, electronic, and ambient genres. Developed creative discipline, technical precision, and long-term project execution skills.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Future Academic & Professional Goals */}
                <div className="text-center sm:text-left">
                  <h2 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 text-foreground">Future Academic & Professional Goals</h2>
                  <div className="space-y-5 sm:space-y-6">
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Medical & Biotech Research</h3>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Pursue advanced research in synthetic biology, biomaterials, and environmental health, exploring innovations such as photosynthetic cement for carbon capture, enzyme-based biosensors for water safety, and quantum dot cooling films. Aim to present work at leading forums including BioGENEius, JSHS, USABO, and the Conrad Challenge.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Healthcare Innovation & Entrepreneurship</h3>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Continue designing mobile health technologies addressing urgent medical needs, including trauma-responsive mental health tools, silent alert systems for at-risk patients, and personalized medicine platforms. Seek hospital internships and lead a student-run Bioengineering Club to cultivate early research and innovation.
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-dusty-rose">Science Communication & Engagement</h3>
                      <p className="mt-3 text-foreground/80 leading-relaxed">
                        Expand a digital platform translating biomedical advances for patients, students, and early-career researchers. Apply human-centered design to health apps for competitions such as the Congressional App Challenge, while growing as a science communicator through Debate Club and selective programs including RSI, SIMR, and Clark Scholars.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card3D>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
