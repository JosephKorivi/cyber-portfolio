export interface ContentItem {
  title: string;
  description: string;
  icon: 'clock' | 'cpu' | 'shield' | 'bot' | 'code' | 'lock';
  url?: string;
  platform: 'youtube' | 'instagram' | 'x';
}

export const techbyjkData = {
  brand: 'TechByJK',
  tagline: 'I try tech. I break it down.',
  description:
    'A content brand where I explore technology, explain complex concepts simply, and share hands-on experiments — from operating system internals to cybersecurity awareness and AI APIs.',
  socials: [
    {
      label: 'YouTube',
      handle: '@techbyjkofficial',
      href: 'https://www.youtube.com/@techbyjkofficial',
      icon: 'youtube' as const,
    },
    {
      label: 'Instagram',
      handle: 'TechByJK',
      href: 'https://www.instagram.com/TechByJK',
      icon: 'instagram' as const,
    },
    {
      label: 'X (Twitter)',
      handle: '@JosephKorivi09',
      href: 'https://x.com/JosephKorivi09',
      icon: 'twitter' as const,
    },
  ],
};

export const contentItems: ContentItem[] = [
  {
    title: 'Cybersecurity Fundamentals',
    description:
      'Covering core security concepts — threats, vulnerabilities, defenses — in an approachable way.',
    icon: 'shield',
    platform: 'youtube',
  },
  {
    title: 'Have I Been Pwned — Password Breach Awareness',
    description:
      'Demonstrating how to check if your passwords have been exposed in known data breaches and why it matters.',
    icon: 'lock',
    platform: 'youtube',
  },
  {
    title: 'The Year 2038 Problem',
    description:
      'Explaining the Y2038 problem — how 32-bit Unix time overflows and what it means for systems worldwide.',
    icon: 'clock',
    platform: 'youtube',
    // TODO: Add published video URL when available
  },
  {
    title: 'Operating System Kernels',
    description:
      'Breaking down what an OS kernel does, how it manages resources, and why it matters to developers and security.',
    icon: 'cpu',
    platform: 'youtube',
  },
  {
    title: 'Gemini API Chatbot',
    description:
      'Building a chatbot with the Gemini API and demonstrating how to integrate LLM APIs into applications.',
    icon: 'bot',
    platform: 'youtube',
  },
  {
    title: 'G-Code & Technical Concepts',
    description:
      'Explaining G-code, how CNC machines interpret instructions, and the intersection of code and physical systems.',
    icon: 'code',
    platform: 'youtube',
  },
];
