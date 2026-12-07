import {
  Youtube,
  Instagram,
  Twitter,
  Clock,
  Cpu,
  Shield,
  Bot,
  Code,
  Lock,
  ExternalLink,
  type LucideIcon,
} from 'lucide-react';
import { SectionWrapper, SectionHeading } from './SectionWrapper';
import { techbyjkData, contentItems } from '@/data/techbyjk';

const contentIconMap: Record<string, LucideIcon> = {
  clock: Clock,
  cpu: Cpu,
  shield: Shield,
  bot: Bot,
  code: Code,
  lock: Lock,
};

const platformIconMap: Record<string, LucideIcon> = {
  youtube: Youtube,
  instagram: Instagram,
  twitter: Twitter,
};

export function TechByJK() {
  return (
    <SectionWrapper id="techbyjk">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="content"
          title="TechByJK"
          description="Where I explore technology, explain complex concepts, and share hands-on experiments."
        />

        <div className="grid gap-12 lg:grid-cols-3 lg:gap-16">
          {/* Left: brand info */}
          <div className="lg:col-span-1">
            <div className="card-surface p-6 lg:sticky lg:top-24">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-600/30 bg-brand-500/10">
                  <span className="font-mono text-lg font-bold text-brand-400">JK</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{techbyjkData.brand}</h3>
                  <p className="text-sm text-brand-300">{techbyjkData.tagline}</p>
                </div>
              </div>

              <p className="mb-6 text-sm leading-relaxed text-gray-400">
                {techbyjkData.description}
              </p>

              <div className="space-y-2">
                {techbyjkData.socials.map((social) => {
                  const Icon = platformIconMap[social.icon] ?? Youtube;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-lg border border-base-border bg-base-elevated px-4 py-2.5 transition-all duration-200 hover:border-brand-600/40 hover:bg-brand-500/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-brand-400" />
                        <span className="text-sm font-medium text-gray-300">{social.label}</span>
                      </span>
                      <span className="font-mono text-xs text-gray-500">{social.handle}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: content cards */}
          <div className="lg:col-span-2">
            <h3 className="mb-4 font-mono text-sm text-brand-400">content/</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {contentItems.map((item) => {
                const Icon = contentIconMap[item.icon] ?? Code;
                const PlatformIcon = platformIconMap[item.platform] ?? Youtube;
                return (
                  <div
                    key={item.title}
                    className="card-surface card-surface-hover group p-5"
                  >
                    <div className="mb-3 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-base-elevated">
                        <Icon className="h-5 w-5 text-brand-400" />
                      </div>
                      <PlatformIcon className="h-4 w-4 text-gray-500" />
                    </div>

                    <h4 className="mb-2 text-sm font-semibold text-white">{item.title}</h4>
                    <p className="text-sm leading-relaxed text-gray-500">{item.description}</p>

                    {item.url && (
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-brand-300 transition-colors hover:text-brand-200"
                      >
                        Watch / View
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
