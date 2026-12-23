export const PROFILE = {
  name: 'Asif Ahmed',
  firstName: 'Asif',
  initials: 'AS',
  role: 'Creative Developer & Web Designer',
  tagline:
    'A creative developer interested in building modern websites, apps and interactive digital experiences.',
  email: 'asifahmedhp845@gmail.com',
  phone: '01300797376',
  phoneDisplay: '01300-797376',
  github: 'https://github.com/asifahmedhp845-sudo',
  githubHandle: 'asifahmedhp845-sudo',
  linkedin: 'https://www.linkedin.com/in/asif-ahmed-hp/',
  linkedinHandle: 'asif-ahmed-hp',
  education: 'HSC Student',
} as const;

export type Project = {
  id: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  status: string;
  shortDescription: string;
  tags: string[];
  caseStudy: {
    objective: string;
    direction: string;
    process: string;
    features: string[];
    learnings: string;
  };
  visual: {
    // Abstract art-directed visual, described by composition tokens rendered in CSS
    palette: [string, string];
    motif: 'grid' | 'orb' | 'road' | 'wave';
  };
};

export const PROJECTS: Project[] = [
  {
    id: 'number-mind',
    index: '01',
    title: 'Number Mind',
    kind: 'Browser Game',
    year: 'Concept',
    status: 'In development',
    shortDescription:
      'A browser-based number guessing adventure with multiple levels, layered clues, progress tracking and game statistics.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    caseStudy: {
      objective:
        'Turn a familiar pencil-and-paper deduction game into a polished digital experience with progression that keeps players thinking one level deeper each round.',
      direction:
        'A focused, tactile interface — quiet surfaces, strong numerals and restrained accent color so every clue feels legible and deliberate. Feedback is calm and readable rather than flashy.',
      process:
        'Started with the core guessing loop, then layered level design, a clue system, progress tracking and statistics on top. Each addition was tested against the first principle: the game must stay instantly understandable.',
      features: [
        'Multiple escalating levels',
        'Layered clue system',
        'Progress tracking across sessions',
        'Game statistics and round history',
      ],
      learnings:
        'Designing game feedback taught me how small details — timing, state transitions, empty states — shape how alive an interface feels.',
    },
    visual: { palette: ['#161618', '#2a2a2e'], motif: 'grid' },
  },
  {
    id: 'apex-motors',
    index: '02',
    title: 'Apex Motors',
    kind: 'Automotive Website Concept',
    year: 'Concept',
    status: 'Design concept',
    shortDescription:
      'A premium automotive website concept focused on modern visual presentation and the sculptural side of automotive design.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    caseStudy: {
      objective:
        'Explore how a premium automotive brand could present itself online — where the car is treated like sculpture and the interface almost disappears.',
      direction:
        'Cinematic full-width imagery, deep blacks, tight editorial typography and generous negative space. Every scroll should feel like walking through a showroom at night.',
      process:
        'Began with moodboarding luxury automotive photography, then built the layout around large visual moments: a hero reveal, spec highlights presented as typography, and quiet detail sections.',
      features: [
        'Cinematic hero presentation',
        'Editorial model showcases',
        'Specification typography layouts',
        'Dark showroom visual language',
      ],
      learnings:
        'Working with large imagery and negative space showed me how restraint — fewer elements, larger moments — creates a sense of luxury.',
    },
    visual: { palette: ['#101012', '#1e1e21'], motif: 'orb' },
  },
  {
    id: 'neon-rush',
    index: '03',
    title: 'Neon Rush',
    kind: '3D Driving Game Concept',
    year: 'Concept',
    status: 'Early exploration',
    shortDescription:
      'An immersive 3D open-road driving game concept built with Three.js — speed, light and an endless road.',
    tags: ['JavaScript', 'Three.js'],
    caseStudy: {
      objective:
        'Learn real-time 3D on the web by building a playable open-road driving experience — a moving classroom for lighting, cameras and motion.',
      direction:
        'A dark landscape cut by ribbons of light. The road itself is the design object: reflective, endless, and framed by a low camera that sells the sense of speed.',
      process:
        'Explored Three.js fundamentals first — scenes, geometry, camera control — then composed the road, environment lighting and movement into a looping driving feel. Performance guided every decision.',
      features: [
        'Real-time 3D environment',
        'Open-road movement and camera work',
        'Dynamic lighting composition',
        'Performance-conscious rendering',
      ],
      learnings:
        'Three.js taught me to think in frames — keeping a scene smooth at 60fps is a design constraint that shapes every technical choice.',
    },
    visual: { palette: ['#0a0a0b', '#161618'], motif: 'road' },
  },
  {
    id: 'sunset-coast-rider',
    index: '04',
    title: 'Sunset Coast Rider',
    kind: '3D Motorcycle Game Concept',
    year: 'Concept',
    status: 'Early exploration',
    shortDescription:
      'A third-person motorcycle game concept set along a 3D coastal environment, with interactive gameplay and a strong sense of place.',
    tags: ['JavaScript', 'Three.js'],
    caseStudy: {
      objective:
        'Push my 3D work further than a road alone: an open coastal world with atmosphere, a third-person camera and a destination the player actually wants to ride toward.',
      direction:
        'Warm dusk light over water, long shadows and a winding coastline. The palette shifts from deep sea blues to warm horizon tones, and the bike is the only moving silhouette.',
      process:
        'Built on what Neon Rush taught me — added a third-person camera, terrain shaping, environmental color grading and simple interactive objectives to give the ride purpose.',
      features: [
        'Third-person camera system',
        '3D coastal environment',
        'Interactive gameplay loop',
        'Atmospheric color and lighting',
      ],
      learnings:
        'Atmosphere is engineered, not decorated: fog, light temperature and camera height do more for mood than any texture ever could.',
    },
    visual: { palette: ['#12100e', '#241c14'], motif: 'wave' },
  },
];

export const SKILLS = {
  frontend: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript'],
  interactive3d: ['Three.js'],
} as const;

export const PROCESS = [
  {
    step: '01',
    title: 'Discover',
    description: 'Understand the purpose, audience and creative direction.',
  },
  {
    step: '02',
    title: 'Design',
    description: 'Explore layouts, visual identity and interaction ideas.',
  },
  {
    step: '03',
    title: 'Develop',
    description: 'Turn the concept into a functional digital experience.',
  },
  {
    step: '04',
    title: 'Refine',
    description: 'Improve usability, responsiveness, performance and details.',
  },
] as const;
