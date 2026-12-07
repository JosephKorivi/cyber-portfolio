import {
  Mail,
  Linkedin,
  Github,
  Youtube,
  Instagram,
  Twitter,
  FileText,
  Flag,
  type LucideIcon,
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  mail: Mail,
  linkedin: Linkedin,
  github: Github,
  youtube: Youtube,
  instagram: Instagram,
  twitter: Twitter,
  fileText: FileText,
  tryhackme: Flag,
};

interface SocialIconProps {
  name: string;
  className?: string;
}

export function SocialIcon({ name, className = 'h-5 w-5' }: SocialIconProps) {
  const Icon = iconMap[name] ?? Mail;
  return <Icon className={className} />;
}
