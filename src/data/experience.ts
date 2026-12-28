export interface ExperienceItem {
  role: string;
  organization: string;
  type: 'work' | 'training' | 'education';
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
    role: 'Advanced Diploma in Cybersecurity',
    organization: 'WILA',
    type: 'training',
    description:
      'Structured cybersecurity diploma, currently in progress, covering Linux, networking fundamentals, and security concepts.',
    responsibilities: [
      'Practicing Linux administration and command-line skills',
      'Studying networking fundamentals, TCP/IP, and the OSI model',
      'Gaining exposure to security tools and methodologies',
    ],
    technologies: ['Linux', 'Networking', 'TCP/IP', 'Security fundamentals'],
    current: true,
  },
  {
    role: 'Software Developer',
    organization: 'Koding Caravan Pvt. Ltd.',
    type: 'work',
    startDate: 'Aug 2025',
    endDate: 'Nov 2026',
    description:
      'Full-stack and mobile application development across multiple projects, working with React Native, Next.js, Node.js, and related technologies.',
    responsibilities: [
      'Developed and maintained web and mobile applications using React Native, Next.js, and Node.js',
      'Integrated REST APIs and worked with authentication, authorization, and access-control mechanisms',
      'Diagnosed and resolved application and API issues through debugging and systematic troubleshooting',
      'Worked with database operations and application integration workflows',
      'Applied knowledge of application architecture and security considerations during development',
    ],
    technologies: ['React Native', 'Next.js', 'Node.js', 'REST APIs', 'JavaScript', 'TypeScript'],
    current: false,
  },
  {
    role: 'B.Tech, Computer Science and Engineering',
    organization: 'Vasireddy Venkatadri Institute of Technology',
    type: 'education',
    location: 'Guntur, India',
    description: 'Graduated in 2025 with a CGPA of 8.26 / 10.',
    responsibilities: [],
    technologies: [],
    current: false,
  },
];

export interface Certificate {
  issuer: string;
  title: string;
}

// CEH v13 and the WILA diploma are listed above as training, so they are not repeated here.
export const certificates: Certificate[] = [
  { issuer: 'Cisco Networking Academy', title: 'Introduction to Cybersecurity' },
  { issuer: 'Fortinet', title: 'Cybersecurity and Cloud Fundamentals' },
  { issuer: 'KC7 Foundation', title: 'Completed a Cybersecurity Investigation' },
  { issuer: 'KC7 Foundation', title: 'Kusto Query Language' },
  { issuer: 'Centri', title: 'Network Analysis' },
  { issuer: 'HackerRank', title: 'SQL' },
  { issuer: 'freeCodeCamp', title: 'Responsive Web Design' },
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
