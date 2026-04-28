export interface Project {
  id: number
  title: string
  description: string
  stack: string[]
  link: string
  color: string
}

export interface Certification {
  id: number
  title: string
  issuer: string
  date: string
  icon: string
}

export interface Achievement {
  id: number
  title: string
  description: string
  icon: string
  type: 'combat' | 'legendary' | 'mythic' | 'epic'
}

export interface Skill {
  name: string
  level: number
}

export interface SkillCluster {
  title: string
  subtitle: string
  type: 'dev' | 'creative' | 'tools'
  skills: Skill[]
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Apple Clone',
    description: 'Pixel-perfect static replica of the Apple India homepage — 3D hover transforms, scroll-driven reveals, zero frameworks. Pure craft.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#00ff88',
  },
  {
    id: 2,
    title: 'Yucca Clone',
    description: 'High-fidelity packaging website clone with complex lift-scroll animations, RTL marquees, and interactive parallax elements.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#4488ff',
  },
  {
    id: 3,
    title: 'TCS Website',
    description: 'Corporate-grade recreation with parallax hero, responsive grid system, and brand-level attention to every pixel.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#ff2a2a',
  },
  {
    id: 4,
    title: '3D World Engine',
    description: 'This portfolio itself — a WebGL cinematic world with 15,000 particles, custom GLSL shaders, and spirit-camera movement.',
    stack: ['React', 'Three.js', 'GLSL', 'TypeScript'],
    link: 'https://github.com/adityarasal006-coder/MyPortfolio',
    color: '#cc44ff',
  },
  {
    id: 5,
    title: 'Blender Environments',
    description: 'Cinematic 3D environments — PBR materials, volumetric lighting, environmental storytelling inspired by AAA game worlds.',
    stack: ['Blender', 'PBR', 'Compositing'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#ffcc66',
  },
  {
    id: 6,
    title: 'Marquee Animations',
    description: 'Production-ready scroll animations with configurable RTL/LTR direction, GSAP integration, and CSS-only fallbacks.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#00ff88',
  },
]

export const certifications: Certification[] = [
  {
    id: 1,
    title: 'Web Development Fundamentals',
    issuer: 'Coursera / Google',
    date: '2024',
    icon: '🏆',
  },
  {
    id: 2,
    title: 'C++ Programming',
    issuer: 'HackerRank',
    date: '2024',
    icon: '⚔️',
  },
  {
    id: 3,
    title: 'Java Foundations',
    issuer: 'Oracle Academy',
    date: '2024',
    icon: '🛡️',
  },
  {
    id: 4,
    title: 'Blender 3D Modeling',
    issuer: 'Udemy',
    date: '2025',
    icon: '🎨',
  },
  {
    id: 5,
    title: 'Git & GitHub Mastery',
    issuer: 'GitHub Education',
    date: '2024',
    icon: '⚡',
  },
]

export const achievements: Achievement[] = [
  {
    id: 1,
    title: 'First Blood',
    description: 'Published first project on GitHub',
    icon: '🗡️',
    type: 'combat',
  },
  {
    id: 2,
    title: 'World Builder',
    description: 'Created a 3D environment in Blender from scratch',
    icon: '🌍',
    type: 'legendary',
  },
  {
    id: 3,
    title: 'Code Poet',
    description: 'Wrote poetry in Hindi, Marathi & code in the same night',
    icon: '✍️',
    type: 'mythic',
  },
  {
    id: 4,
    title: 'Pixel Perfect',
    description: 'Cloned Apple.com with zero framework, zero deviation',
    icon: '🎯',
    type: 'epic',
  },
  {
    id: 5,
    title: 'Demon Mode',
    description: 'Built this portfolio — a living, breathing web world',
    icon: '👹',
    type: 'mythic',
  },
  {
    id: 6,
    title: 'Guitar Hero',
    description: 'Plays guitar between debugging sessions',
    icon: '🎸',
    type: 'combat',
  },
  {
    id: 7,
    title: 'Caffeine Engine',
    description: 'Fueled by espresso, americano & cold brew',
    icon: '☕',
    type: 'legendary',
  },
  {
    id: 8,
    title: 'Five Languages',
    description: 'Writes in C, C++, Java, HTML/CSS & JavaScript',
    icon: '💀',
    type: 'epic',
  },
]

export const skillClusters: SkillCluster[] = [
  {
    title: 'Languages',
    subtitle: 'Code & Syntax',
    type: 'dev',
    skills: [
      { name: 'HTML / CSS', level: 85 },
      { name: 'JavaScript', level: 78 },
      { name: 'C', level: 70 },
      { name: 'C++', level: 65 },
      { name: 'Java', level: 72 },
    ],
  },
  {
    title: 'Creative',
    subtitle: '3D & Design',
    type: 'creative',
    skills: [
      { name: 'Blender', level: 80 },
      { name: 'Unreal Engine', level: 72 },
      { name: 'UI / UX Design', level: 75 },
      { name: '3D Modeling', level: 70 },
      { name: 'Motion Design', level: 62 },
    ],
  },
  {
    title: 'Tools',
    subtitle: 'Workflow & Platforms',
    type: 'tools',
    skills: [
      { name: 'Git / GitHub', level: 85 },
      { name: 'VS Code', level: 92 },
      { name: 'Figma', level: 68 },
      { name: 'Linux / Terminal', level: 65 },
      { name: 'Vite / Webpack', level: 60 },
    ],
  },
]

export const personalInfo = {
  name: 'Aditya Vinod Rasal',
  firstName: 'Aditya',
  lastName: 'Rasal',
  title: 'DEMON DEVELOPER',
  role: 'Creative Developer & Computer Science Student',
  bio: `Passionate Computer Science student blending logic with creativity, building digital experiences while exploring the depth of technology and imagination. A learner who believes in consistent growth and meaningful creation.`,
  workStyle: `Focused on development and creative building with a disciplined and immersive workflow. Performs best in a calm, distraction-free environment with soft music in the background — fueled by espresso and uninterrupted focus.`,
  hobbies: ['Hindi Poetry', 'Marathi Poetry', 'Guitar', 'Reading', 'Digital Art'],
  email: 'adityarasal006@gmail.com',
  github: 'https://github.com/adityarasal006-coder',
  linkedin: 'https://www.linkedin.com/in/aditya-rasal-942b5535a/',
  location: 'Pune, India',
  focus: 'Web Dev & 3D Creative',
  // RPG stats
  stats: {
    creativity: 92,
    logic: 85,
    discipline: 88,
    curiosity: 95,
    determination: 90,
  },
}
