import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowLeft, ChevronDown, ExternalLink, ImageIcon } from 'lucide-react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { LabDiagram } from '@/components/soc-lab/LabDiagram';
import {
  documentation,
  implementationSteps,
  investigations,
  machines,
  overview,
  skills,
  socLab,
  technologies,
  trafficWorkflow,
  type Investigation,
} from '@/data/socLab';
import { heroData } from '@/data/profile';
import { siteUrl } from '@/data/site';

const pageTitle = `Snort 3 + Wazuh SOC Lab — ${heroData.name}`;

export const metadata: Metadata = {
  title: pageTitle,
  description: socLab.summary,
  alternates: siteUrl ? { canonical: socLab.path } : undefined,
  openGraph: {
    type: 'article',
    title: pageTitle,
    description: socLab.summary,
    images: ['/opengraph-image'],
  },
  twitter: { card: 'summary_large_image', title: pageTitle, description: socLab.summary },
};

const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'workflow', label: 'Workflow' },
  { id: 'investigations', label: 'Investigations' },
  { id: 'skills', label: 'Skills' },
  { id: 'documentation', label: 'Documentation' },
];

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="border-t border-base-border py-12 md:py-16">
      <h2 id={`${id}-heading`} className="section-title">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400">{intro}</p>}
      <div className="mt-8">{children}</div>
    </section>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <h4 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-brand-400">{children}</h4>;
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex gap-2.5 text-sm leading-relaxed text-gray-400">
          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function InvestigationCard({ item }: { item: Investigation }) {
  return (
    <details className="card-surface group" open={Boolean(item.evidence || item.reference)}>
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-xl p-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 [&::-webkit-details-marker]:hidden">
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-white">{item.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-gray-400">{item.objective}</p>
        </div>
        <ChevronDown
          className="mt-1 h-5 w-5 shrink-0 text-gray-500 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="grid gap-6 border-t border-base-border p-5 lg:grid-cols-2">
        <div className="space-y-4">
          <div>
            <Label>Data source</Label>
            <p className="text-sm text-gray-400">{item.dataSource}</p>
          </div>
          <div>
            <Label>Methodology</Label>
            <ol className="list-decimal space-y-1.5 pl-5 text-sm leading-relaxed text-gray-400 marker:text-brand-400">
              {item.methodology.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div>
            <Label>Security relevance</Label>
            <p className="text-sm leading-relaxed text-gray-400">{item.securityRelevance}</p>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <Label>Evidence</Label>
            {item.evidence ? (
              <a
                href={item.evidence.src}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
              >
                <Image
                  src={item.evidence.src}
                  alt={item.evidence.alt}
                  width={item.evidence.width}
                  height={item.evidence.height}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="h-auto w-full rounded-lg border border-base-border"
                />
                <span className="mt-1.5 block text-xs text-gray-500">Open full size</span>
              </a>
            ) : (
              <div className="flex min-h-40 flex-col items-center justify-center rounded-lg border border-dashed border-base-border-hover bg-base p-4 text-center">
                <ImageIcon className="h-6 w-6 text-gray-500" aria-hidden="true" />
                <p className="mt-2 text-sm text-gray-400">Screenshot to be added</p>
                <p className="mt-1 text-xs text-gray-500">{item.evidenceNeeded}</p>
              </div>
            )}
          </div>
          {item.reference && (
            <figure>
              <figcaption className="mb-1.5 text-xs font-semibold text-yellow-300">
                Reference example, not from my lab
              </figcaption>
              <Image
                src={item.reference.src}
                alt={`Reference example, not from my lab: ${item.reference.alt}`}
                width={item.reference.width}
                height={item.reference.height}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full rounded-lg border border-dashed border-yellow-500/40"
              />
            </figure>
          )}
          <div>
            <Label>Observations</Label>
            <p className="text-sm leading-relaxed text-gray-400">{item.observations ?? 'Write-up pending.'}</p>
          </div>
        </div>
      </div>
    </details>
  );
}

export default function SocLabPage() {
  return (
    <div className="min-h-screen bg-base">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />

      <main id="main" tabIndex={-1} className="px-6 pb-16 pt-24 md:px-12 lg:px-20">
        <div className="mx-auto max-w-6xl">
          <Link href="/#cybersecurity" className="btn-ghost -ml-4">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Cybersecurity
          </Link>

          <header className="pb-10 pt-6">
            <ul className="flex flex-wrap gap-2" aria-label="Project categories">
              {socLab.categories.map((category) => (
                <li key={category} className="tag-brand">
                  {category}
                </li>
              ))}
            </ul>
            <h1 className="mt-5 max-w-4xl text-3xl font-bold leading-tight tracking-tight text-white md:text-5xl">
              {socLab.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg">{socLab.summary}</p>

            <nav aria-label="On this page" className="mt-8">
              <ul className="flex flex-wrap gap-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className="tag hover:border-brand-600/50 hover:text-white">
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </header>

          <Section id="overview" title="Project overview">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-4 text-[15px] leading-relaxed text-gray-400">
                {overview.introduction.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <h3 className="pt-2 text-base font-semibold text-white">Problem statement</h3>
                <p>{overview.problem}</p>
                <h3 className="pt-2 text-base font-semibold text-white">Real-world SOC relevance</h3>
                <p>{overview.relevance}</p>
              </div>
              <div className="space-y-4">
                <div className="card-surface p-5">
                  <h3 className="mb-3 text-base font-semibold text-white">Objectives</h3>
                  <BulletList items={overview.objectives} />
                </div>
                <div className="card-surface p-5">
                  <h3 className="text-base font-semibold text-white">My role</h3>
                  <p className="mb-3 mt-1 text-sm text-gray-400">{overview.role}</p>
                  <BulletList items={overview.responsibilities} />
                </div>
              </div>
            </div>
          </Section>

          <Section
            id="architecture"
            title="Lab architecture"
            intro="Two telemetry paths, network and endpoint, meet in Wazuh."
          >
            <LabDiagram />

            <h3 className="mb-4 mt-10 text-lg font-semibold text-white">Machines and platform roles</h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {machines.map((machine) => (
                <li key={machine.name} className="card-surface p-5">
                  <p className="font-mono text-xs text-brand-400">{machine.role}</p>
                  <h4 className="mt-1 text-sm font-semibold text-white">{machine.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{machine.description}</p>
                </li>
              ))}
            </ul>

            <div className="mt-10 grid gap-8 lg:grid-cols-2">
              <div>
                <h3 className="mb-3 text-lg font-semibold text-white">Network topology</h3>
                <p className="text-sm leading-relaxed text-gray-400">
                  The lab runs on virtual machines in VMware Workstation. Kali Linux is the traffic source,
                  Metasploitable the target, Ubuntu the Snort 3 sensor, and Windows 10 the monitored endpoint. Snort&apos;s
                  HOME_NET and EXTERNAL_NET variables separate the protected lab addresses from everything else.
                </p>
              </div>
              <div>
                <h3 className="mb-3 text-lg font-semibold text-white">Monitoring workflow</h3>
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-relaxed text-gray-400 marker:text-brand-400">
                  {trafficWorkflow.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            </div>
          </Section>

          <Section id="technologies" title="Technologies used">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {technologies.map((technology) => (
                <li key={technology.name} className="card-surface p-5">
                  <p className="font-mono text-xs text-brand-400">{technology.type}</p>
                  <h3 className="mt-1 text-sm font-semibold text-white">{technology.name}</h3>
                  <p className="mt-1.5 text-sm text-gray-400">{technology.use}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="workflow" title="Implementation workflow" intro="The build, in the order it was done.">
            <ol className="relative space-y-6 border-l border-base-border-hover pl-8">
              {implementationSteps.map((step, index) => (
                <li key={step.title} className="relative">
                  <span
                    className="absolute -left-[2.8rem] flex h-7 w-7 items-center justify-center rounded-full border border-brand-600/50 bg-base-surface font-mono text-xs text-brand-300"
                    aria-hidden="true"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-sm font-semibold text-white">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-400">{step.detail}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section
            id="investigations"
            title="Detection and investigation"
            intro="How each area is investigated. Open a card for the method, evidence, and observations."
          >
            <div className="space-y-4">
              {investigations.map((item) => (
                <InvestigationCard key={item.title} item={item} />
              ))}
            </div>
          </Section>

          <Section id="skills" title="Skills demonstrated">
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => (
                <div key={skill.name} className="border-l-2 border-brand-600/50 pl-4">
                  <dt className="text-sm font-semibold text-white">{skill.name}</dt>
                  <dd className="mt-1 text-sm text-gray-400">{skill.applied}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section id="documentation" title="Project documentation">
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {documentation.map((doc) => (
                <li key={doc.title} className="card-surface p-5">
                  <h3 className="text-sm font-semibold text-white">{doc.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{doc.description}</p>
                  {doc.url ? (
                    <a
                      href={doc.url}
                      {...(doc.url.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-brand-200"
                    >
                      View {doc.title.toLowerCase()}
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-3 font-mono text-xs text-gray-500">Not yet published</p>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <p className="rounded-lg border border-base-border bg-base-surface px-4 py-3 font-mono text-xs text-gray-500">
            All testing was performed against machines in my own isolated lab.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
