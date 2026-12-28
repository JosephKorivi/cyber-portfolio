export type SkillLevel = 'practical' | 'intermediate' | 'foundational' | 'learning';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  title: string;
  icon: 'code' | 'layout' | 'server' | 'database' | 'cloud' | 'shield' | 'wrench';
  skills: Skill[];
}

export const skillLevelMeta: Record<
  SkillLevel,
  {
    label: string;
    shortLabel: string;
    description: string;
    color: string;
    dot: string;
    badge: string;
    mark: string;
  }
> = {
  practical: {
    label: 'Practical Experience',
    shortLabel: 'Practical',
    description: 'Used in projects or labs',
    color: 'text-brand-300',
    dot: 'bg-brand-400',
    badge: 'border-brand-500/30 bg-brand-500/10 text-brand-300',
    mark: 'border-brand-700/40 bg-brand-500/10 text-brand-300',
  },
  intermediate: {
    label: 'Intermediate Knowledge',
    shortLabel: 'Intermediate',
    description: 'Hands-on practice',
    color: 'text-yellow-300',
    dot: 'bg-yellow-400',
    badge: 'border-yellow-500/30 bg-yellow-500/10 text-yellow-300',
    mark: 'border-yellow-700/40 bg-yellow-500/10 text-yellow-300',
  },
  foundational: {
    label: 'Foundational Knowledge',
    shortLabel: 'Foundational',
    description: 'Basic understanding',
    color: 'text-orange-400',
    dot: 'bg-orange-500',
    badge: 'border-orange-500/30 bg-orange-500/10 text-orange-400',
    mark: 'border-orange-700/40 bg-orange-500/10 text-orange-400',
  },
  learning: {
    label: 'Currently Learning',
    shortLabel: 'Learning',
    description: 'Actively exploring',
    color: 'text-sky-400',
    dot: 'bg-sky-400',
    badge: 'border-sky-500/30 bg-sky-500/10 text-sky-400',
    mark: 'border-sky-700/40 bg-sky-500/10 text-sky-400',
  },
};

export const skillCategories: SkillCategory[] = [
  {
    title: 'SOC & Security Monitoring',
    icon: 'shield',
    skills: [
      { name: 'Security Monitoring', level: 'practical' },
      { name: 'Wazuh SIEM', level: 'practical' },
      { name: 'Snort 3 IDS', level: 'practical' },
      { name: 'Sysmon', level: 'practical' },
      { name: 'Log Analysis', level: 'practical' },
      { name: 'Alert Triage', level: 'intermediate' },
      { name: 'Security Event Investigation', level: 'intermediate' },
      { name: 'Windows Event Logs', level: 'intermediate' },
      { name: 'Threat Detection', level: 'intermediate' },
      { name: 'MITRE ATT&CK', level: 'foundational' },
      { name: 'Splunk', level: 'foundational' },
      { name: 'KQL', level: 'foundational' },
      { name: 'IOC Analysis', level: 'foundational' },
      { name: 'Incident Response', level: 'foundational' },
    ],
  },
  {
    title: 'Cybersecurity & Systems',
    icon: 'shield',
    skills: [
      { name: 'Linux', level: 'practical' },
      { name: 'Kali Linux', level: 'practical' },
      { name: 'Windows', level: 'practical' },
      { name: 'VMware Workstation', level: 'practical' },
      { name: 'Networking', level: 'practical' },
      { name: 'OSI Model', level: 'practical' },
      { name: 'TCP/IP', level: 'practical' },
      { name: 'Wireshark', level: 'practical' },
      { name: 'Nmap', level: 'practical' },
      { name: 'Burp Suite', level: 'practical' },
      { name: 'DNS', level: 'intermediate' },
      { name: 'HTTP/HTTPS', level: 'intermediate' },
      { name: 'DHCP', level: 'foundational' },
      { name: 'FortiGate Firewall', level: 'foundational' },
      { name: 'OSINT', level: 'intermediate' },
      { name: 'Maltego', level: 'intermediate' },
      { name: 'Wappalyzer', level: 'intermediate' },
      { name: 'Web App Security Testing', level: 'intermediate' },
      { name: 'OWASP Top 10', level: 'intermediate' },
      { name: 'Ethical Hacking', level: 'intermediate' },
      { name: 'Pen-Testing Fundamentals', level: 'intermediate' },
    ],
  },
  {
    title: 'Programming',
    icon: 'code',
    skills: [
      { name: 'Python', level: 'practical' },
      { name: 'JavaScript', level: 'practical' },
      { name: 'TypeScript', level: 'practical' },
      { name: 'SQL', level: 'practical' },
      { name: 'Bash', level: 'foundational' },
      { name: 'Go', level: 'foundational' },
      { name: 'Java', level: 'intermediate' },
    ],
  },
  {
    title: 'Frontend & Mobile',
    icon: 'layout',
    skills: [
      { name: 'React', level: 'practical' },
      { name: 'Next.js', level: 'practical' },
      { name: 'React Native', level: 'practical' },
      { name: 'Flutter', level: 'intermediate' },
    ],
  },
  {
    title: 'Backend',
    icon: 'server',
    skills: [
      { name: 'Node.js', level: 'practical' },
      { name: 'Express.js', level: 'practical' },
      { name: 'NestJS', level: 'intermediate' },
      { name: 'Java Spring Boot', level: 'intermediate' },
      { name: 'Hibernate', level: 'foundational' },
      { name: 'Go', level: 'foundational' },
    ],
  },
  {
    title: 'Databases & Storage',
    icon: 'database',
    skills: [
      { name: 'PostgreSQL', level: 'practical' },
      { name: 'MongoDB', level: 'practical' },
      { name: 'Redis', level: 'intermediate' },
      { name: 'AWS RDS', level: 'intermediate' },
      { name: 'Amazon S3', level: 'intermediate' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: 'cloud',
    skills: [
      { name: 'AWS', level: 'intermediate' },
      { name: 'Docker', level: 'intermediate' },
      { name: 'Kubernetes', level: 'foundational' },
      { name: 'Vercel', level: 'practical' },
      { name: 'GitHub Actions', level: 'intermediate' },
      { name: 'CI/CD', level: 'intermediate' },
      { name: 'ECS Fargate', level: 'foundational' },
      { name: 'Load Balancers', level: 'foundational' },
    ],
  },
  {
    title: 'Other Technical Areas',
    icon: 'wrench',
    skills: [
      { name: 'REST APIs', level: 'intermediate' },
      { name: 'Git', level: 'intermediate' },
      { name: 'GitHub', level: 'intermediate' },
      { name: 'System Design', level: 'intermediate' },
      { name: 'Cisco Packet Tracer', level: 'foundational' },
      { name: 'Gemini API', level: 'intermediate' },
      { name: 'LLM APIs', level: 'intermediate' },
      { name: 'Generative AI', level: 'foundational' },
    ],
  },
];

