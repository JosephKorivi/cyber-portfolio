'use client';

import Link from 'next/link';
import { useState } from 'react';
import {
  Terminal,
  Network,
  Wifi,
  Shield,
  Lock,
  Router,
  FileSearch,
  Search,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  CheckCircle2,
  Clock,
  Circle,
  type LucideIcon,
} from 'lucide-react';
import { SectionWrapper, SectionHeading } from './SectionWrapper';
import {
  cyberTopics,
  cyberCaseStudies,
  type CyberCaseStudy,
} from '@/data/cybersecurity';
import { socLab } from '@/data/socLab';

const iconMap: Record<string, LucideIcon> = {
  terminal: Terminal,
  network: Network,
  wifi: Wifi,
  kali: Search,
  shield: Shield,
  lock: Lock,
  router: Router,
  fileSearch: FileSearch,
};

const statusMeta: Record<
  string,
  { label: string; color: string; Icon: LucideIcon }
> = {
  completed: { label: 'Completed', color: 'text-brand-300', Icon: CheckCircle2 },
  'in-progress': { label: 'Practicing', color: 'text-accent-soft', Icon: Clock },
  planned: { label: 'Planned', color: 'text-gray-500', Icon: Circle },
};

const severityMeta: Record<string, { label: string; color: string }> = {
  low: { label: 'Low', color: 'text-sky-400 bg-sky-400/10 border-sky-400/20' },
  medium: { label: 'Medium', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
  high: { label: 'High', color: 'text-orange-400 bg-orange-400/10 border-orange-400/20' },
  critical: { label: 'Critical', color: 'text-red-400 bg-red-400/10 border-red-400/20' },
  info: { label: 'Informational', color: 'text-gray-400 bg-gray-400/10 border-gray-400/20' },
};

function CaseStudyCard({ study }: { study: CyberCaseStudy }) {
  const [open, setOpen] = useState(false);
  const status = statusMeta[study.status];

  return (
    <div className="card-surface card-surface-hover overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between p-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <status.Icon className={`h-5 w-5 ${status.color}`} />
          <div>
            <h3 className="text-sm font-semibold text-white">{study.title}</h3>
            <p className={`text-xs ${status.color}`}>{status.label}</p>
          </div>
        </div>
        <ChevronDown
          className={`h-5 w-5 flex-shrink-0 text-gray-500 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="border-t border-base-border p-5 space-y-4">
          {/* Objective */}
          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-400">Objective</h4>
            <p className="text-sm text-gray-400">{study.objective}</p>
          </div>

          {/* Scope */}
          <div>
            <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-400">Authorized Scope & Lab Environment</h4>
            <p className="text-sm text-gray-400">{study.scope}</p>
          </div>

          {/* Tools */}
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-400">Tools & Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {study.tools.map((tool) => (
                <span key={tool} className="tag">{tool}</span>
              ))}
            </div>
          </div>

          {/* Methodology */}
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-brand-400">Methodology</h4>
            <ol className="space-y-1.5">
              {study.methodology.map((step, i) => (
                <li key={i} className="flex gap-2 text-sm text-gray-400">
                  <span className="font-mono text-brand-400 flex-shrink-0">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          {/* Evidence */}
          {study.evidence && (
            <div>
              <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-400">Evidence & Screenshots</h4>
              <p className="text-sm text-gray-400">{study.evidence}</p>
            </div>
          )}

          {/* Findings */}
          <div>
            <div className="mb-1 flex items-center gap-2">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-brand-400">Findings</h4>
              {study.severity && (
                <span className={`inline-flex rounded border px-2 py-0.5 text-xs font-medium ${severityMeta[study.severity].color}`}>
                  {severityMeta[study.severity].label}
                </span>
              )}
            </div>
            <p className="text-sm text-gray-400">{study.findings}</p>
          </div>

          {/* Remediation */}
          {study.remediation && (
            <div>
              <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-400">Remediation</h4>
              <p className="text-sm text-gray-400">{study.remediation}</p>
            </div>
          )}

          {/* Lessons */}
          {study.lessons && (
            <div>
              <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-brand-400">Lessons Learned</h4>
              <p className="text-sm text-gray-400">{study.lessons}</p>
            </div>
          )}

          {/* Report link */}
          {study.reportUrl && (
            <a
              href={study.reportUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-brand-200"
            >
              View Report
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      )}
    </div>
  );
}

export function Cybersecurity() {
  return (
    <SectionWrapper id="cybersecurity">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="cybersecurity"
          title="Cybersecurity Lab"
          description="Hands-on work in security monitoring, network detection, packet analysis, reconnaissance, and web application testing, all in authorized lab environments."
        />

        {/* Featured project */}
        <article className="card-surface card-surface-hover mb-12 flex flex-col gap-6 p-6 lg:flex-row lg:items-center lg:justify-between lg:p-8">
          <div className="min-w-0">
            <p className="font-mono text-xs text-brand-400">Featured security project</p>
            <h3 className="mt-2 text-lg font-bold leading-snug text-white md:text-xl">{socLab.title}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400">{socLab.summary}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Main technologies">
              {['Snort 3', 'Wazuh', 'Sysmon', 'Wireshark', 'VMware'].map((tool) => (
                <li key={tool} className="tag">{tool}</li>
              ))}
            </ul>
          </div>
          <Link href={socLab.path} className="btn-primary shrink-0">
            View project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>

        {/* Topic cards */}
        <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cyberTopics.map((topic) => {
            const Icon = iconMap[topic.icon] ?? Terminal;
            const status = statusMeta[topic.status];
            return (
              <div key={topic.title} className="card-surface card-surface-hover p-5">
                <div className="mb-3 flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-base-border bg-base-elevated">
                    <Icon className="h-5 w-5 text-brand-400" />
                  </div>
                  <span className={`inline-flex items-center gap-1 text-xs ${status.color}`}>
                    <status.Icon className="h-3.5 w-3.5" />
                    {status.label}
                  </span>
                </div>
                <h3 className="mb-2 text-sm font-semibold text-white">{topic.title}</h3>
                <p className="text-sm leading-relaxed text-gray-500">{topic.description}</p>
              </div>
            );
          })}
        </div>

        {/* Case studies */}
        <div>
          <h3 className="mb-4 flex items-center gap-2 font-mono text-sm text-brand-400">
            <Terminal className="h-4 w-4" />
            case-studies/
          </h3>

          {cyberCaseStudies.length > 0 ? (
            <div className="space-y-4">
              {cyberCaseStudies.map((study) => (
                <CaseStudyCard key={study.title} study={study} />
              ))}
            </div>
          ) : (
            <div className="card-surface p-8 text-center">
              <p className="text-sm text-gray-500">
                No case studies published yet. Check back as hands-on work is documented.
              </p>
            </div>
          )}

          <div className="mt-6 rounded-lg border border-base-border bg-base-surface px-4 py-3 font-mono text-xs text-gray-500">
            <span className="text-brand-400">$</span> echo &quot;All work is conducted in authorized lab environments only.&quot;
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
