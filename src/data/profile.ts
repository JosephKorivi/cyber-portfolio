export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: 'mail' | 'linkedin' | 'github' | 'youtube' | 'instagram' | 'twitter' | 'fileText' | 'tryhackme';
}

export const socialLinks: SocialLink[] = [
  {
    label: 'Email',
    href: 'mailto:joseph.korivi0911@gmail.com',
    handle: 'joseph.korivi0911@gmail.com',
    icon: 'mail',
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/josephkorivi/',
    handle: 'Joseph Korivi',
    icon: 'linkedin',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/JosephKorivi',
    handle: '@JosephKorivi',
    icon: 'github',
  },
  {
    label: 'TryHackMe',
    href: 'https://tryhackme.com/p/joseph.korivi1109',
    handle: 'joseph.korivi1109',
    icon: 'tryhackme',
  },
  {
    label: 'YouTube',
    href: 'https://www.youtube.com/@techbyjkofficial',
    handle: '@techbyjkofficial',
    icon: 'youtube',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/TechByJK',
    handle: 'TechByJK',
    icon: 'instagram',
  },
  {
    label: 'X (Twitter)',
    href: 'https://x.com/JosephKorivi09',
    handle: '@JosephKorivi09',
    icon: 'twitter',
  },
];

// TODO: Add public/resume.pdf, then set this to '/resume.pdf' to show the resume buttons
export const resumeUrl: string | null = null;

export const heroData = {
  name: 'Joseph Korivi',
  headline: 'I analyze traffic, test applications, and learn how to defend them.',
  roles: 'SOC Analyst | Penetration Testing | Application Security',
  description:
    'Software engineer moving into cybersecurity. I practice web testing with Burp Suite, scanning with Nmap, packet analysis with Wireshark, and monitoring with Wazuh in authorized labs, alongside CEH v13 training.',
};

export const contactData = {
  heading: "Hiring for a SOC or security testing role? Let's connect.",
  subheading:
    'I am looking for SOC analyst and penetration testing opportunities, where my software development background helps me understand the systems I defend and test.',
  email: 'joseph.korivi0911@gmail.com',
};
