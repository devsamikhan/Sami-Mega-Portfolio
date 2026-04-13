/**
 * Portfolio Data
 * All placeholder data for the portfolio website
 */

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  link: string;
  github: string;
  color: string;
  geometryType: 'icosahedron' | 'torus' | 'octahedron' | 'dodecahedron' | 'torusKnot' | 'cone';
}

export interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'design';
  icon: string;
}

export interface Experience {
  year: string;
  title: string;
  company: string;
  description: string;
}

export const personalInfo = {
  name: 'Alex Chen',
  title: 'Creative Developer',
  tagline: 'Building immersive digital experiences at the intersection of design and technology.',
  email: 'hello@alexchen.dev',
  location: 'San Francisco, CA',
  bio: `I'm a creative developer with 5+ years of experience crafting interactive web experiences. 
        I specialize in 3D web, creative coding, and building products that push the boundaries of what's possible in the browser. 
        My work combines technical precision with artistic vision to create memorable digital experiences.`,
  social: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    dribbble: 'https://dribbble.com',
  },
};

export const projects: Project[] = [
  {
    id: 'project-1',
    title: 'Nebula Dashboard',
    description:
      'A real-time data visualization platform with 3D interactive charts and immersive analytics. Built for enterprise clients needing intuitive data exploration.',
    techStack: ['React', 'Three.js', 'WebGL', 'D3.js', 'Node.js'],
    link: '#',
    github: '#',
    color: '#10b981',
    geometryType: 'icosahedron',
  },
  {
    id: 'project-2',
    title: 'SoundScape',
    description:
      'An audio-reactive 3D environment that transforms music into visual landscapes. Users can upload tracks and watch unique worlds generated in real-time.',
    techStack: ['Next.js', 'Web Audio API', 'Three.js', 'GLSL', 'TypeScript'],
    link: '#',
    github: '#',
    color: '#f59e0b',
    geometryType: 'torusKnot',
  },
  {
    id: 'project-3',
    title: 'ArchViz Studio',
    description:
      'Interactive architectural visualization tool enabling real-time 3D model exploration with realistic lighting, materials, and environment effects.',
    techStack: ['React', 'Three.js', 'Blender', 'GSAP', 'Tailwind CSS'],
    link: '#',
    github: '#',
    color: '#ec4899',
    geometryType: 'torus',
  },
  {
    id: 'project-4',
    title: 'Particle Forge',
    description:
      'A creative coding toolkit for generating complex particle systems. Features real-time GPU-accelerated simulations with customizable physics.',
    techStack: ['WebGL2', 'GLSL', 'TypeScript', 'Canvas API', 'Web Workers'],
    link: '#',
    github: '#',
    color: '#8b5cf6',
    geometryType: 'octahedron',
  },
];

export const skills: Skill[] = [
  { name: 'React / Next.js', level: 95, category: 'frontend', icon: '⚛️' },
  { name: 'Three.js / WebGL', level: 90, category: 'frontend', icon: '🎮' },
  { name: 'TypeScript', level: 92, category: 'frontend', icon: '📘' },
  { name: 'GSAP / Framer Motion', level: 88, category: 'frontend', icon: '🎬' },
  { name: 'CSS / Tailwind', level: 93, category: 'frontend', icon: '🎨' },
  { name: 'Node.js', level: 85, category: 'backend', icon: '🟢' },
  { name: 'Python', level: 78, category: 'backend', icon: '🐍' },
  { name: 'PostgreSQL', level: 80, category: 'backend', icon: '🗄️' },
  { name: 'Git / GitHub', level: 92, category: 'tools', icon: '🔧' },
  { name: 'Docker', level: 75, category: 'tools', icon: '🐳' },
  { name: 'Figma', level: 82, category: 'design', icon: '🎯' },
  { name: 'Blender', level: 70, category: 'design', icon: '立方体' },
];

export const experiences: Experience[] = [
  {
    year: '2023 - Present',
    title: 'Senior Creative Developer',
    company: 'Pixel Studios',
    description: 'Leading 3D web experiences and interactive installations for global brands.',
  },
  {
    year: '2021 - 2023',
    title: 'Frontend Developer',
    company: 'TechFlow Inc.',
    description: 'Built responsive web applications with complex animations and data visualization.',
  },
  {
    year: '2019 - 2021',
    title: 'Junior Developer',
    company: 'CodeCraft Agency',
    description: 'Developed websites and interactive prototypes for various clients.',
  },
];

export const navLinks = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];
