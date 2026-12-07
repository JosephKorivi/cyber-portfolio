export interface ExperienceItem {
  role: string;
  organization: string;
  type: 'work' | 'training';
  startDate?: string;
  endDate?: string;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  current?: boolean;
}

export const experiences: ExperienceItem[] = [
  {
    role: 'CEH v13 Training',
    organization: 'EC-Council CEH v13',
    type: 'training',
    description:
      'Undergoing training in the Certified Ethical Hacker v13 curriculum, covering ethical hacking methodologies, tools, and security concepts. This is training, not a completed certification.',
    responsibilities: [
      'Studying ethical hacking methodology and frameworks',
      'Learning penetration-testing tools and techniques in lab environments',
      'Building understanding of attack vectors and defensive strategies',
    ],
    technologies: ['Ethical Hacking', 'Penetration Testing', 'Kali Linux', 'Security Tools'],
    current: true,
  },
  {
    role: 'Cybersecurity Training — WILA',
    organization: 'WILA',
    type: 'training',
    description:
      'Hands-on cybersecurity training covering Linux, networking fundamentals, and security concepts in a structured learning environment.',
    responsibilities: [
      'Practiced Linux administration and command-line skills',
      'Studied networking fundamentals, TCP/IP, and the OSI model',
      'Gained exposure to security tools and methodologies',
    ],
    technologies: ['Linux', 'Networking', 'TCP/IP', 'Security fundamentals'],
    current: false,
  },
  {
    role: 'Software Engineer',
    organization: 'Koding Caravan Pvt. Ltd.',
    type: 'work',
    description:
      'Full-stack and mobile application development across multiple projects, working with React Native, Next.js, Node.js, and related technologies.',
    responsibilities: [
      'Developed and maintained mobile and web applications using React Native, Next.js, and Node.js',
      'Collaborated on backend API design and integration',
      'Contributed to code quality, debugging, and feature implementation',
      // TODO: Add verified accomplishments
    ],
    technologies: ['React Native', 'Next.js', 'Node.js', 'JavaScript', 'TypeScript'],
    current: false,
  },
];

export interface LearningItem {
  topic: string;
  description: string;
  status: 'learning' | 'practicing' | 'completed';
  icon: 'terminal' | 'cpu' | 'network' | 'shield' | 'cloud' | 'layers';
}

export const learningJourney: LearningItem[] = [
  {
    topic: 'Cybersecurity & Penetration Testing',
    description: 'Ethical hacking, security methodology, and hands-on pen-testing practice in authorized labs.',
    status: 'practicing',
    icon: 'shield',
  },
  {
    topic: 'Networking',
    description: 'Network protocols, troubleshooting, subnetting, and network diagnostics.',
    status: 'practicing',
    icon: 'network',
  },
  {
    topic: 'Linux',
    description: 'From fundamentals toward advanced administration, shell scripting, and system management.',
    status: 'practicing',
    icon: 'terminal',
  },
  {
    topic: 'Operating Systems & Architecture',
    description: 'Understanding OS internals, computer architecture, and how systems work at a low level.',
    status: 'learning',
    icon: 'cpu',
  },
  {
    topic: 'Cloud Infrastructure & DevOps',
    description: 'AWS services, containerization, CI/CD pipelines, and infrastructure as code.',
    status: 'practicing',
    icon: 'cloud',
  },
  {
    topic: 'System Design & Scalable Architecture',
    description: 'Designing distributed systems, understanding scalability, reliability, and performance trade-offs.',
    status: 'learning',
    icon: 'layers',
  },
];

export const learningStatusMeta: Record<
  'learning' | 'practicing' | 'completed',
  { label: string; color: string; dot: string }
> = {
  learning: { label: 'Learning', color: 'text-sky-400', dot: 'bg-sky-400' },
  practicing: { label: 'Practicing', color: 'text-accent-soft', dot: 'bg-accent' },
  completed: { label: 'Completed', color: 'text-brand-300', dot: 'bg-brand-400' },
};
