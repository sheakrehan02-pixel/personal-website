export type Source = { label: string; href: string };
export type Figure = { src: string; alt: string; caption: string; width: number; height: number };

export const introduction = {
  hero: 'I am interested in the fundamental principles that govern the physical universe and the complex systems underlying human health.',
  about: [
    'My interests span mathematics, physics, medicine, and computational science. Through independent projects, scientific exploration, and interdisciplinary thinking, I explore how ideas from different fields can connect to solve challenging problems.',
    'I aim to use mathematical and scientific reasoning to contribute to progress in medicine, technology, and our understanding of the natural world.',
    'I am a student at Centennial High School in Frisco, Texas, with interests spanning mathematics, physics, medicine, and computational science.',
    'I am particularly interested in understanding complex systems and discovering connections between seemingly different fields. I enjoy exploring how mathematical principles and computational approaches can be applied to questions in physics, biology, and healthcare.',
    'Through independent programming projects, computational simulations, engineering initiatives, and scientific exploration, I pursue opportunities to connect theoretical understanding with practical applications.',
    'My long-term goal is to combine medicine and scientific research, particularly by identifying mathematical relationships within healthcare and developing interdisciplinary approaches to complex biomedical problems.',
  ],
};

export const scientists = [
  { id: 'newton', name: 'Isaac Newton', note: 'Newton joined mathematics to the physical world: the laws of motion and universal gravitation made celestial and terrestrial mechanics one subject.' },
  { id: 'einstein', name: 'Albert Einstein', note: 'Einstein recast space, time, and gravity through conceptual thought experiments, showing how a change in first principles can reorganize an entire field.' },
  { id: 'feynman', name: 'Richard Feynman', note: 'Feynman treated understanding as the ability to rebuild an idea from its mechanism, and he insisted that calculation, intuition, and experiment stay in contact.' },
  { id: 'oppenheimer', name: 'J. Robert Oppenheimer', note: 'Oppenheimer worked at the meeting point of theoretical physics and large scientific collaboration, where mathematical models had to answer to experiment and consequence.' },
];

const conrad2025 = [
  {
    label: '2024–25 · 5,000 students from 82 countries enrolled',
    href: 'https://conrad.spacecenter.org/conrad-challenge-2024-2025-by-the-numbers/',
  },
];

const conrad2026 = [
  {
    label: '2025–26 · 1,750+ projects from 70+ countries',
    href: 'https://conrad.spacecenter.org/2026-awards/',
  },
];

const dallasFair2026 = [
  {
    label: '2026 · 1,085 projects across both divisions',
    href: 'https://www.pisd.edu/p/~board/plano-isd-headlines-news-4433/post/2026-dallas-regional-science-and-engineering-fair-results',
  },
];

export const projects = [
  {
    title: 'Provolve',
    animation: 'atom',
    category: 'Interactive science and mathematical exploration',
    description: [
      'Provolve is an independently developed interactive platform exploring science, mathematics, and complex ideas through experimentation, visualization, and intuitive explanations.',
      'The platform brings together interactive physics scenarios, educational experiences, and mathematical challenges designed to make abstract concepts more accessible. Its goal is to encourage curiosity, conceptual understanding, and scientific exploration through interactive technology.',
      'The live site is built with HTML, CSS, and JavaScript. What If… uses Three.js for the interactive scenes. An earlier Astro version of the project remains in the repository.',
    ],
    outcome: 'Public interactive platform with What If…, Simplify It, and A Problem a Day.',
    links: [
      { label: 'Visit Provolve', href: 'https://provolve.net/' },
      { label: 'GitHub repository', href: 'https://github.com/sheakrehan02-pixel/provolve' },
      { label: 'What If… · seven physics scenarios', href: 'https://provolve.net/what-if' },
      { label: 'Simplify It · wave interference', href: 'https://provolve.net/simplify' },
      { label: 'A Problem a Day · estimation challenge', href: 'https://provolve.net/problem' },
    ],
  },
  {
    title: 'Reading Alzheimer’s from handwriting',
    animation: 'helix',
    category: 'Independent machine learning · real patient data',
    description: [
      'This project uses DARWIN, a public set of handwriting measurements from 174 people, 89 of them with Alzheimer’s disease. Each person did 25 short writing tasks on a tablet.',
      'The question was how much of the signal is simply time. One number, a person’s average time per task, separates the two groups with an AUC of 0.91. A random forest using all 450 measurements reaches 0.96. So slowness explains most of it, and the pen movements add something real on top.',
      'It also tests a common mistake. Choosing the best 20 measurements before splitting the data gives 64% accuracy even when the diagnoses are shuffled, where 50% is the honest answer.',
      'An earlier version used a popular Kaggle file. The labels in that file turned out to follow a five-column rule, so it could not teach a model anything about the disease. That audit is in the same repository.',
    ],
    outcome: 'A student study of 174 people from one source. It is not a diagnostic tool.',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/sheakrehan02-pixel/alzheimers-classification-pipeline' },
      { label: 'Audit of the synthetic dataset', href: 'https://github.com/sheakrehan02-pixel/alzheimers-classification-pipeline/blob/main/LABEL_AUDIT.md' },
      { label: 'DARWIN dataset at UCI', href: 'https://archive.ics.uci.edu/dataset/732/darwin' },
    ],
  },
  {
    title: 'Ceramic heat-conduction simulation',
    animation: 'reel',
    category: 'Computational science-fair project',
    description: [
      'A computational science-fair project exploring transient heat conduction through ceramic materials using numerical simulation.',
      'The Python model follows heat through a 20 mm slab with one face held at 800 °C. My first version compared plain ceramic with ceramic that stores extra heat as a wax-like filler melts. It overstated the benefit, because it treated the whole slab as filler. Rebuilt as a true mixture, the delay at mid-depth fell from 284% to about 40%.',
      'The newer model asks what fire tests ask: how long until the cold face rises by 139 °C? With 20% filler, wax adds 36% to that time, but it burns. Aluminium hydroxide, which does not burn, adds 37%, as long as its particles conduct heat no better than the ceramic. If they conduct much better, the gain disappears.',
      'A sweep shows the general rule: a filler protects best when it absorbs heat just below the temperature you are trying to stay under.',
      'The solver matches the exact solution for plain ceramic to within 0.1%. These are simulation results, not measurements.',
    ],
    outcome: 'Science-fair computational study. The repository reports model results only; no physical ceramic samples were tested in that code.',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/sheakrehan02-pixel/ceramic-heat-conduction-simulation' },
    ],
    sources: dallasFair2026,
    figures: [
      {
        src: '/evidence/science-fair-board.webp',
        alt: 'Science-fair project board titled Self-Healing Heat-Adaptive Bioceramics for Wildfire-Resistant Construction',
        caption: 'My science-fair project board.',
        width: 1024,
        height: 789,
      },
    ],
  },
  {
    title: 'N-Body gravity simulator',
    animation: 'atom',
    category: 'Computational physics',
    description: [
      'A computational physics project exploring gravitational interactions between multiple bodies through numerical simulation.',
      'The project connects classical mechanics, mathematical modeling, and programming to investigate how interacting gravitational systems evolve over time. In two dimensions, each body feels a softened Newtonian acceleration aᵢ = Σⱼ G mⱼ (rⱼ − rᵢ) / (|rⱼ − rᵢ|² + ε²)^(3/2), which is exactly the slope of its softened potential.',
      'The integrator is velocity Verlet, with finer steps during close passes, so a body dropped into the star no longer creates energy out of nothing. The sandbox includes a star-and-planets preset, the equal-mass figure-eight three-body orbit, click-to-drop bodies, orbital trails, and a live readout of total energy and ΔE/E₀.',
    ],
    outcome: 'Interactive 2D gravity sandbox written in Python with NumPy and Matplotlib.',
    links: [
      { label: 'GitHub repository', href: 'https://github.com/sheakrehan02-pixel/N-Body-Gravity-Simulator' },
    ],
  },
  {
    title: 'BlindAid',
    animation: 'optic',
    category: 'Assistive engineering',
    description: [
      'BlindAid is an assistive mobility technology project designed to help visually impaired individuals detect obstacles beyond the reach of a conventional cane.',
      'I co-led the development of a smart cane incorporating multidirectional sensors and real-time feedback to improve environmental awareness.',
    ],
    outcome: 'The project advanced to the Innovation Stage of the Conrad Challenge in two consecutive competition cycles, 2025 and 2026.',
    links: [
      { label: 'Visit BlindAid', href: 'https://blindaid.world' },
    ],
    sources: [...conrad2025, ...conrad2026],
    video: {
      src: '/media/blindaid-demo.mp4',
      label: 'BlindAid demonstration',
      aria: 'BlindAid project demonstration',
    },
  },
  {
    title: 'Project Orbitalis',
    animation: 'optic',
    category: 'Conrad Challenge · Aerospace & Aviation · 2025–2026',
    description: [
      'Project Orbitalis was our team’s entry in the 2025–2026 Conrad Challenge in the Aerospace & Aviation category.',
      'The project advanced from the Activation Stage to the Innovation Stage following review by the Conrad Challenge.',
    ],
    outcome: 'Advanced from the Activation Stage to the Innovation Stage.',
    sources: conrad2026,
    figures: [
      {
        src: '/evidence/orbitalis-conrad-email.webp',
        alt: 'Conrad Challenge email confirming Project Orbitalis advanced from Activation Stage to Innovation Stage in Aerospace and Aviation',
        caption: 'Conrad Challenge email confirming Project Orbitalis advanced to the Innovation Stage.',
        width: 390,
        height: 568,
      },
    ],
  },
  {
    title: 'PulseStudio',
    animation: 'wave',
    category: 'Interactive music application',
    description: [
      'PulseStudio is an independently developed interactive music application exploring the intersection of software engineering, creative technology, and music.',
      'The live studio is a browser practice room with twelve labs covering rhythm, pitch, sound design, pattern, harmony, creativity, tempo, intervals, dynamics, memory, scales, and groove. A 12-question listening test recommends labs, and progress stays in the browser.',
      'The application is built with Next.js, TypeScript, Tailwind CSS, and the Web Audio API, using recorded piano, percussion, and orchestral samples. The rhythm lab schedules beats on the audio clock and shows how many milliseconds early or late each tap was. Every listening question is generated from sound events, and automated tests check that each answer matches what is played.',
    ],
    outcome: 'Front-end prototype. There is no account system or cloud sync.',
    links: [
      { label: 'Open PulseStudio', href: 'https://pulsestudio-pi.vercel.app/studio/' },
      { label: 'GitHub repository', href: 'https://github.com/sheakrehan02-pixel/pulsestudio' },
    ],
  },
];

export const experiences = [
  {
    title: 'Medical internship',
    location: 'India',
    date: 'July 13–31, 2026',
    result: 'India · Internship under Dr. Gandhamsetty Mohan Babu',
    description: 'Completed a medical internship involving structured clinical training and observational learning across outpatient and inpatient services. Worked under the guidance and supervision of medical staff, gaining exposure to clinical workflows, hospital services, and patient-care environments.',
    sources: [{ label: 'Internship certificate', href: '/evidence/internship-certificate.pdf' }],
  },
  {
    title: 'Asthma and Allergy Center',
    location: 'Frisco, Texas',
    date: 'June 2026',
    hours: 4,
    description: 'Shadowed clinical care at an asthma and allergy practice in Frisco, observing outpatient workflows under physician supervision.',
  },
  {
    title: 'Natural Pediatrics',
    location: 'Plano, Texas',
    date: 'June 2025',
    hours: 8,
    description: 'Shadowed pediatric visits in Plano, observing preventive care, clinical assessment, and physician–patient communication in an outpatient setting.',
  },
  {
    title: 'Dental Hub (Dr. Chakrapani)',
    location: 'Frisco, Texas',
    date: '2025–2026',
    hours: 8,
    description: 'Shadowed dental care in Frisco, observing clinical workflows and patient communication under the supervising dentist.',
  },
  {
    title: 'SSM Health Rehabilitation Hospital',
    location: 'Bridgeton, Missouri',
    date: 'March 2024',
    hours: 20,
    description: 'Shadowed hospital medicine at SSM Health Rehabilitation Hospital for 20 hours, observing inpatient rehabilitation care and coordination among the clinical team.',
  },
  {
    title: 'Community Medical Camp',
    location: 'India',
    date: '2025',
    description: 'Volunteered at a community medical camp in India that served approximately 100 patients, assisting with intake and care coordination under the medical team. I was mentioned in local newspaper coverage of the camp.',
  },
  {
    title: 'Lifted Hospice',
    location: 'Volunteer',
    date: 'Enrolled volunteer',
    hours: 2,
    result: 'Enrolled volunteer · 2 hours',
    description: 'Enrolled Lifted Hospice volunteer. Worked 2 hours on musical arts and crafts to help patients.',
  },
];

export const stats = [
  { label: 'Unweighted GPA', value: '4.0', unit: '/ 4.0', animation: 'mars' },
  { label: 'Weighted GPA', value: '5.309', unit: '/ 6.0', animation: 'saturn' },
  { label: 'Class Rank', value: '18', unit: '/ 476', animation: 'moon' },
];

export const achievements = [
  {
    title: 'American Invitational Mathematics Examination',
    subtitle: '2027 AIME',
    result: 'AIME qualifier · AMC 12A 96/150',
    description: 'Qualified for the 2027 AIME with an AMC 12A score of 96/150. The AIME qualification threshold for the 2026 AMC 12 cycle is 85/150, so this score is 11 points above the cutoff.',
    sources: [{
      label: 'MAA · 2027 AIME qualification thresholds',
      href: 'https://maa.org/news/maa-announces-official-testing-centers-for-the-2027-american-invitational-mathematics-examination/',
    }],
  },
  {
    title: 'Conrad Challenge · BlindAid',
    subtitle: '2025',
    result: 'Innovation Stage',
    description: 'In the 2025 Conrad Challenge cycle, our team advanced to the Innovation Stage with BlindAid, a smart mobility cane that uses sensors to warn users of nearby obstacles.',
    sources: conrad2025,
  },
  {
    title: 'Conrad Challenge · Project Orbitalis',
    subtitle: '2026',
    result: 'Activation Stage to Innovation Stage',
    description: 'In the 2025–2026 Conrad Challenge, Project Orbitalis advanced from the Activation Stage to the Innovation Stage in Aerospace & Aviation. This is a separate project from BlindAid.',
    sources: [
      ...conrad2026,
      { label: 'Conrad Challenge advancement email', href: '/evidence/orbitalis-conrad-email.webp' },
    ],
  },
  {
    title: 'Dallas Regional Science and Engineering Fair',
    subtitle: '2026',
    result: 'Regional qualifier',
    description: 'Qualified for the 2026 Dallas Regional Science and Engineering Fair with the ceramic heat-conduction science-fair project.',
    sources: dallasFair2026,
  },
  {
    title: 'Business Professionals of America',
    subtitle: '2025',
    result: 'Regional competitor',
    description: 'Competed at the regional level in the Texas BPA program.',
    sources: [{ label: 'Texas BPA · 50+ events across 3 levels', href: 'https://bpa.org/texas/' }],
  },
  {
    title: 'USA Biology Bowl',
    subtitle: '2025',
    result: 'Participant',
    description: 'Competed in molecular biology, genetics, physiology, ecology and biochemistry.',
    sources: [{ label: 'Open round format · 90 questions in 120 minutes', href: 'https://biologybowl.org/competition/' }],
  },
  {
    title: 'International Biology Battle',
    subtitle: 'May 2, 2026',
    result: 'Participant',
    description: 'Received a Certificate of Achievement as a participant in the 2026 International Biology Battle, awarded for biological knowledge and scientific reasoning.',
    sources: [{ label: '2026 certificate of achievement', href: '/evidence/international-biology-battle-2026.webp' }],
  },
];

export const activities = [
  {
    title: 'Research Club',
    role: 'Member',
    period: '2024–2025',
    description: 'Member during freshman year, participating in biology-focused scientific exploration and collaborative learning.',
  },
  {
    title: 'Biology Club',
    role: 'Member',
    period: 'Through 2026',
    description: 'Member of Biology Club through 2026. This is a separate club from Research Club.',
  },
  {
    title: 'Mu Alpha Theta',
    role: 'Member',
    period: 'March 2026 – Present',
    description: 'Member of Mu Alpha Theta, the mathematics honor society.',
  },
  {
    title: 'Debate and Speech',
    role: 'Extemporaneous speaking',
    period: 'March 2024 – 2026',
    description: 'Researched and delivered speeches on current issues.',
  },
  {
    title: 'Null_Hypothesis',
    role: 'Scientific communication',
    period: 'March 2025 – Present',
    description: 'I publish short scientific explanations on physics and related questions.',
    sources: [
      { label: 'Could A Human Survive On Miller’s Planet for 24 Hours?', href: 'https://www.youtube.com/watch?v=rfv_lgBLdrw' },
      { label: 'ArrowOfTime', href: 'https://www.youtube.com/watch?v=uqqdyf21yLk' },
      { label: 'Concerns Regarding Parabens', href: 'https://www.youtube.com/watch?v=mKSH0aXFHYg' },
      { label: 'Channel · @Simplify_It_R', href: 'https://www.youtube.com/@Simplify_It_R' },
    ],
  },
];

export const skillCategories = [
  {
    title: 'Programming',
    skills: ['Python', 'TypeScript', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    title: 'Software development',
    skills: ['Next.js', 'React', 'Astro', 'Tailwind CSS', 'Vite', 'Three.js', 'Web Audio API'],
  },
  {
    title: 'Scientific computing',
    skills: ['NumPy', 'pandas', 'SciPy', 'Matplotlib', 'Lightkurve'],
  },
  {
    title: 'Numerical simulation',
    skills: ['Explicit finite-difference heat transfer', 'Velocity Verlet integration', 'N-body gravitation'],
  },
  {
    title: 'Machine learning',
    skills: ['scikit-learn', 'Logistic regression', 'Random Forest', 'SHAP'],
  },
];

export const goals = [
  {
    title: 'Mathematics, physics, and medicine',
    description: 'I am particularly interested in the intersection of mathematics, physics, and medicine. One of my central intellectual goals is to identify mathematical connections within healthcare and biological systems, exploring how mathematical modeling and computational methods can provide new ways of understanding complex biomedical problems.',
  },
  {
    title: 'Physical systems and interdisciplinary insight',
    description: 'I am also interested in the fundamental principles governing physical systems and how ideas from different scientific disciplines can be combined to generate new insights.',
  },
  {
    title: 'Medicine and scientific research',
    description: 'Ultimately, I hope to pursue a career combining medicine and scientific research, contributing to scientific progress through interdisciplinary thinking and mathematical reasoning.',
  },
];
