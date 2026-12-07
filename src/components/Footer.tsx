import { Terminal } from 'lucide-react';
import { SocialIcon } from './SocialIcon';
import { socialLinks } from '@/data/profile';
import { heroData } from '@/data/profile';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-base-border bg-base-surface">
      <div className="mx-auto max-w-7xl px-6 py-10 md:px-12">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Terminal className="h-5 w-5 text-brand-400" />
            <div>
              <p className="font-mono text-sm font-bold text-white">
                {heroData.name}<span className="text-brand-400">_</span>
              </p>
              <p className="text-xs text-gray-500">SOC Analyst &amp; Penetration Testing</p>
            </div>
          </div>

          {/* Social icons */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.icon === 'mail' ? undefined : '_blank'}
                rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-base-border bg-base-elevated text-gray-400 transition-all duration-200 hover:border-brand-600/40 hover:text-brand-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                aria-label={link.label}
              >
                <SocialIcon name={link.icon} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Terminal-inspired line */}
        <div className="mt-8 border-t border-base-border pt-6 text-center">
          <p className="font-mono text-xs text-gray-500">
            <span className="text-brand-400">$</span> echo &quot;© {year} {heroData.name}. All rights reserved.&quot;
          </p>
        </div>
      </div>
    </footer>
  );
}
