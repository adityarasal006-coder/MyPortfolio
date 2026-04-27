export interface Project {
  id: number
  title: string
  description: string
  stack: string[]
  link: string
  color: string
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'Apple Clone',
    description: 'A pixel-perfect static replica of the Apple India homepage built with pure HTML & CSS, featuring 3D hover animations and scroll-driven effects that look custom-authored.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#00ff88',
  },
  {
    id: 2,
    title: 'Yucca Clone',
    description: 'A high-performance clone of the yucca.co.za packaging website with complex lift scroll animations, right-to-left marquees, and interactive UI elements.',
    stack: ['HTML', 'CSS', 'JavaScript', 'GSAP'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#4488ff',
  },
  {
    id: 3,
    title: 'TCS Website Clone',
    description: 'Faithful recreation of the TCS corporate website — parallax hero, responsive layouts, pixel-perfect footer, and professional brand-level attention to detail.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#ff44aa',
  },
  {
    id: 4,
    title: '3D Environment',
    description: 'An immersive 3D industrial environment built in Blender and Unreal Engine — cinematic lighting, PBR materials, real-time rendering, and environmental storytelling.',
    stack: ['Blender', 'Unreal Engine', 'PBR'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#cc44ff',
  },
  {
    id: 5,
    title: 'Portfolio v2',
    description: 'This very website — a WebGL-powered 3D portfolio with Three.js, custom GLSL shaders, 8000-particle system, post-processing pipeline, and scroll-driven camera.',
    stack: ['React', 'Three.js', 'GSAP', 'TypeScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#00ff88',
  },
  {
    id: 6,
    title: 'Marquee Animations',
    description: 'Production-ready marquee scroll animations with configurable RTL/LTR direction, easing curves, GSAP integration, and CSS-only fallbacks for accessibility.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/adityarasal006-coder',
    color: '#4488ff',
  },
]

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
  role: 'Creative Developer & Computer Science Student',
  bio: `Passionate Computer Science student blending logic with creativity, building digital experiences while exploring the depth of technology and imagination. A learner who believes in consistent growth and meaningful creation.`,
  workStyle: `Focused on development and creative building with a disciplined and immersive workflow. Performs best in a calm, distraction-free environment with soft music in the background — fueled by espresso and uninterrupted focus.`,
  hobbies: ['✍️ Hindi Poetry', '✍️ Marathi Poetry', '🎸 Guitar', '📚 Reading', '🎨 Digital Art'],
  email: 'adityarasal006@gmail.com',
  github: 'https://github.com/adityarasal006-coder',
  linkedin: 'https://www.linkedin.com/in/aditya-rasal-942b5535a/',
  location: 'Pune, India',
  focus: 'Web Dev & 3D Creative',
}
