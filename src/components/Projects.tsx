'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Box,
  Brain,
  CheckCircle2,
  ChevronDown,
  Code2,
  Database,
  ExternalLink,
  FileText,
  Github,
  Globe2,
  GraduationCap,
  Layers,
  Lightbulb,
  MapPin,
  Mountain,
  Smartphone,
  Star,
  type LucideIcon,
} from 'lucide-react';
import { projects, type Project, type ProjectCategory } from '@/data/projects';
import { SectionWrapper } from './SectionWrapper';

const projectFilters: { value: ProjectCategory | 'all'; label: string }[] = [
  { value: 'all', label: 'All Projects' },
  { value: 'Mobile Apps', label: 'Mobile Apps' },
  { value: 'Web Applications', label: 'Web Applications' },
  { value: 'Full-Stack', label: 'Full-Stack' },
  { value: 'Enterprise', label: 'Enterprise' },
  { value: 'Personal / Learning', label: 'Personal / Learning' },
];

const projectStatus: Record<Project['status'], { label: string; className: string }> = {
  featured: {
    label: 'Featured',
    className: 'border-brand-500/50 bg-brand-500/15 text-brand-200',
  },
  shipped: {
    label: 'Shipped',
    className: 'border-brand-500/35 bg-brand-500/10 text-brand-300',
  },
  'in-progress': {
    label: 'In Progress',
    className: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-300',
  },
};

const artworkTheme: Record<
  Project['visual'],
  {
    background: string;
    glow: string;
    screen: string;
    accent: string;
    accentSoft: string;
    accentMedium: string;
    accentStrong: string;
    icon: LucideIcon;
  }
> = {
  mobile: {
    background: 'from-[#061910] via-[#0b271a] to-[#080e11]',
    glow: 'bg-emerald-400/25',
    screen: 'from-[#153b27] to-[#07140e]',
    accent: 'bg-emerald-300',
    accentSoft: 'bg-emerald-300/20',
    accentMedium: 'bg-emerald-300/40',
    accentStrong: 'bg-emerald-300/70',
    icon: Smartphone,
  },
  web: {
    background: 'from-[#071a13] via-[#0c2d20] to-[#08100e]',
    glow: 'bg-brand-400/25',
    screen: 'from-[#15412b] to-[#08130d]',
    accent: 'bg-brand-300',
    accentSoft: 'bg-brand-300/20',
    accentMedium: 'bg-brand-300/40',
    accentStrong: 'bg-brand-300/70',
    icon: Globe2,
  },
  dashboard: {
    background: 'from-[#08121b] via-[#0c2530] to-[#090e14]',
    glow: 'bg-sky-400/20',
    screen: 'from-[#153349] to-[#0a141d]',
    accent: 'bg-sky-300',
    accentSoft: 'bg-sky-300/20',
    accentMedium: 'bg-sky-300/40',
    accentStrong: 'bg-sky-300/70',
    icon: Layers,
  },
  travel: {
    background: 'from-[#07131e] via-[#102c3d] to-[#0a1017]',
    glow: 'bg-cyan-400/20',
    screen: 'from-[#174054] to-[#0b151e]',
    accent: 'bg-cyan-300',
    accentSoft: 'bg-cyan-300/20',
    accentMedium: 'bg-cyan-300/40',
    accentStrong: 'bg-cyan-300/70',
    icon: MapPin,
  },
};

const projectMarks: Record<string, LucideIcon> = {
  'koding-caravan-mobile': Code2,
  'vishwas-edu-tech': GraduationCap,
  'koding-caravan-web': Code2,
  'happy-minds-360': Brain,
  'school-management-system': GraduationCap,
  mysafarr: MapPin,
};

function PhonePreview({ screen, accentSoft, secondary = false }: {
  screen: string;
  accentSoft: string;
  secondary?: boolean;
}) {
  return (
    <div
      className={`relative h-[132px] w-[70px] rounded-[1.1rem] border border-white/20 bg-[#080d0b] p-1.5 shadow-2xl ${
        secondary ? 'translate-y-2 rotate-[9deg]' : '-translate-y-1 -rotate-[9deg]'
      }`}
    >
      <div className={`h-full overflow-hidden rounded-[0.8rem] bg-gradient-to-b ${screen} p-2`}>
        <div className="mx-auto mb-2 h-1 w-6 rounded-full bg-white/25" />
        <div className={`h-8 rounded-md ${accentSoft}`}>
          <div className="p-1.5">
            <div className="h-1 w-7 rounded-full bg-white/50" />
            <div className="mt-1 h-1 w-4 rounded-full bg-white/25" />
          </div>
        </div>
        <div className="mt-2 flex gap-1">
          <div className={`h-7 flex-1 rounded ${accentSoft}`} />
          <div className="h-7 flex-1 rounded bg-white/10" />
        </div>
        <div className="mt-2 space-y-1.5">
          <div className="h-1 w-full rounded-full bg-white/30" />
          <div className="h-1 w-4/5 rounded-full bg-white/15" />
        </div>
      </div>
    </div>
  );
}

function BrowserPreview({ project, screen, accent, accentSoft, accentMedium, accentStrong }: {
  project: Project;
  screen: string;
  accent: string;
  accentSoft: string;
  accentMedium: string;
  accentStrong: string;
}) {
  const isDashboard = project.visual === 'dashboard';
  const isTravel = project.visual === 'travel';

  return (
    <div className="absolute right-4 top-5 h-[118px] w-[72%] max-w-[290px] -rotate-2 overflow-hidden rounded-xl border border-white/20 bg-[#07100d]/95 p-1 shadow-2xl sm:right-6">
      <div className={`h-full overflow-hidden rounded-lg bg-gradient-to-br ${screen}`}>
        <div className="flex h-5 items-center gap-1 border-b border-white/10 bg-black/20 px-2">
          <span className="h-1 w-1 rounded-full bg-red-300/70" />
          <span className="h-1 w-1 rounded-full bg-yellow-300/70" />
          <span className={`h-1 w-1 rounded-full ${accent}`} />
          <div className="ml-2 h-1 w-16 rounded-full bg-white/10" />
        </div>

        {isDashboard ? (
          <div className="flex h-[calc(100%_-_1.25rem)] gap-2 p-2">
            <div className="w-7 shrink-0 space-y-1.5 border-r border-white/10 pr-1.5">
              <div className={`mb-2 h-3 rounded ${accentMedium}`} />
              <div className="h-1 rounded bg-white/25" />
              <div className="h-1 rounded bg-white/15" />
              <div className="h-1 rounded bg-white/15" />
              <div className="h-1 rounded bg-white/15" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="mb-2 flex items-center justify-between">
                <div className="h-1.5 w-16 rounded-full bg-white/45" />
                <div className={`h-3 w-8 rounded ${accentSoft}`} />
              </div>
              <div className="grid grid-cols-3 gap-1">
                {[0, 1, 2].map((item) => (
                  <div key={item} className="h-7 rounded border border-white/10 bg-white/[0.06] p-1">
                    <div className={`h-1 w-3/4 rounded-full ${accentMedium}`} />
                    <div className="mt-1 h-1 w-1/2 rounded-full bg-white/20" />
                  </div>
                ))}
              </div>
              <div className="mt-1.5 flex h-8 items-end gap-1 rounded border border-white/10 bg-black/10 px-2 pt-1">
                {[35, 60, 45, 80, 55, 92, 70, 100].map((height, item) => (
                  <div
                    key={item}
                    className={`flex-1 rounded-t-sm ${accentStrong}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex h-[calc(100%_-_1.25rem)] items-center gap-2 p-3">
            <div className="w-[42%] shrink-0">
              <div className={`mb-1 h-1 w-8 rounded-full ${accentStrong}`} />
              <div className="h-2 w-full rounded-full bg-white/75" />
              <div className="mt-1 h-2 w-3/4 rounded-full bg-white/55" />
              <div className="mt-2 h-1 w-full rounded-full bg-white/20" />
              <div className="mt-1 h-1 w-4/5 rounded-full bg-white/15" />
              <div className={`mt-2 h-3 w-10 rounded ${accentStrong}`} />
            </div>
            {isTravel ? (
              <div className="relative h-full flex-1 overflow-hidden rounded-md bg-gradient-to-br from-sky-300/30 via-cyan-700/30 to-slate-900/60">
                <div className="absolute -bottom-3 -left-2 h-12 w-20 rotate-12 rounded-t-full bg-teal-300/30" />
                <div className="absolute -bottom-5 right-0 h-16 w-24 -rotate-12 rounded-t-full bg-blue-200/20" />
                <MapPin className="absolute right-3 top-3 h-4 w-4 text-cyan-200" />
              </div>
            ) : (
              <div className="grid h-full flex-1 grid-cols-2 gap-1">
                {[0, 1, 2, 3].map((item) => (
                  <div
                    key={item}
                    className={`rounded-md border border-white/10 ${item === 0 ? accentSoft : 'bg-white/[0.06]'}`}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ProjectArtwork({ project }: { project: Project }) {
  const theme = artworkTheme[project.visual];
  const Mark = projectMarks[project.id] ?? theme.icon;
  const firstCategory = project.categories[0];

  return (
    <div className={`relative h-40 overflow-hidden border-b border-base-border bg-gradient-to-br ${theme.background}`}>
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
      <div className={`absolute -right-8 -top-10 h-40 w-40 rounded-full ${theme.glow} blur-3xl`} aria-hidden="true" />

      {project.visual === 'mobile' ? (
        project.imageFit !== 'contain' && (
          <div className="absolute right-8 top-2 flex items-end gap-1 sm:right-12 sm:gap-2" aria-hidden="true">
            <PhonePreview screen={theme.screen} accentSoft={theme.accentSoft} />
            <PhonePreview screen={theme.screen} accentSoft={theme.accentSoft} secondary />
          </div>
        )
      ) : (
        <BrowserPreview
          project={project}
          screen={theme.screen}
          accent={theme.accent}
          accentSoft={theme.accentSoft}
          accentMedium={theme.accentMedium}
          accentStrong={theme.accentStrong}
        />
      )}

      {project.image && (
        <>
          {project.imageFit === 'contain' && (
            <Image
              src={project.image}
              alt=""
              aria-hidden="true"
              fill
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
              onError={(event) => {
                event.currentTarget.style.display = 'none';
              }}
              className="scale-110 object-cover opacity-40 blur-md"
            />
          )}
          <Image
            src={project.image}
            alt={project.imageAlt ?? `Illustrative image for ${project.title}`}
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
            className={project.imageFit === 'contain'
              ? '!left-auto !right-[28%] z-10 !w-[45%] object-contain drop-shadow-2xl'
              : 'z-10 object-cover'}
          />
        </>
      )}

      <div className="absolute inset-0 z-20 bg-gradient-to-t from-[#060c09]/90 via-[#060c09]/10 to-black/25" aria-hidden="true" />

      <div className="absolute left-4 top-3.5 z-30">
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold backdrop-blur-sm ${projectStatus[project.status].className}`}>
          <Star className="h-3 w-3 fill-current" aria-hidden="true" />
          {projectStatus[project.status].label}
        </span>
      </div>
      <span className="absolute right-4 top-4 z-30 rounded-full border border-white/10 bg-black/25 px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-gray-300 backdrop-blur-sm">
        {firstCategory}
      </span>

      <div className="absolute bottom-3 left-4 z-30 flex h-10 w-10 items-center justify-center rounded-lg border border-white/70 bg-white text-base shadow-lg">
        <Mark className="h-5 w-5 text-gray-900" aria-hidden="true" />
      </div>
      <span className="sr-only">Illustrative project preview</span>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [expanded, setExpanded] = useState(false);
  const contributions = project.contributions.filter((item) => !/\bTODO\b/i.test(item));
  const challenge = /\bTODO\b/i.test(project.challenges) ? null : project.challenges;

  const toggleDetails = () => setExpanded((current) => !current);

  return (
    <article className="group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-brand-900/60 bg-base-surface/70 transition duration-300 hover:-translate-y-0.5 hover:border-brand-700/70 hover:bg-base-surface hover:shadow-[0_18px_60px_-42px_rgba(38,137,13,0.7)]">
      <ProjectArtwork project={project} />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <h3 className="min-w-0 flex-1 text-base font-semibold leading-snug text-white sm:text-[17px]">
            {project.title}
          </h3>
          <button
            type="button"
            onClick={toggleDetails}
            aria-expanded={expanded}
            aria-label={`${expanded ? 'Hide' : 'Show'} details for ${project.title}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-800/80 bg-brand-500/5 text-gray-200 transition hover:border-brand-500/70 hover:bg-brand-500/15 hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <ArrowRight className={`h-4 w-4 transition-transform duration-200 ${expanded ? 'rotate-90' : 'group-hover:translate-x-0.5'}`} />
          </button>
        </div>

        <p className="mt-1.5 line-clamp-2 min-h-10 text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((technology) => (
            <span
              key={technology}
              className="rounded-md border border-brand-800/60 bg-brand-500/5 px-2.5 py-1 text-[11px] font-medium text-brand-200"
            >
              {technology}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="rounded-md border border-base-border bg-base-elevated px-2.5 py-1 text-[11px] text-gray-400">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {expanded && (
          <div className="mt-4 space-y-4 border-t border-base-border pt-4">
            {contributions.length > 0 && (
              <div>
                <h4 className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                  <CheckCircle2 className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                  Key Contributions
                </h4>
                <ul className="space-y-1.5">
                  {contributions.map((contribution) => (
                    <li key={contribution} className="flex gap-2 text-xs leading-relaxed text-gray-400">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400" />
                      {contribution}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h4 className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                <Layers className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                Architecture
              </h4>
              <p className="text-xs leading-relaxed text-gray-400">{project.architecture}</p>
            </div>

            {challenge && (
              <div>
                <h4 className="mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                  <Mountain className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                  Challenges
                </h4>
                <p className="text-xs leading-relaxed text-gray-400">{challenge}</p>
              </div>
            )}
          </div>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-base-border/80 pt-3.5">
          <button
            type="button"
            onClick={toggleDetails}
            aria-expanded={expanded}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-300 transition hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {expanded ? 'Hide Details' : 'Details'}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>

          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-gray-400 transition hover:text-brand-200">
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live Demo
            </a>
          )}

          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-xs text-gray-400 transition hover:text-brand-200">
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<ProjectCategory | 'all'>('all');

  const filteredProjects = useMemo(
    () => filter === 'all' ? projects : projects.filter((project) => project.categories.includes(filter)),
    [filter],
  );

  const mobileProjectCount = projects.filter((project) => project.categories.includes('Mobile Apps')).length;
  const webProjectCount = projects.filter((project) => project.categories.includes('Web Applications')).length;
  const technologyCount = new Set(projects.flatMap((project) => project.technologies)).size;

  const summary = [
    { label: 'Major Projects', detail: 'Real-world builds', value: projects.length, Icon: Box },
    { label: 'Mobile Apps', detail: 'Projects', value: mobileProjectCount, Icon: Smartphone },
    { label: 'Web Platforms', detail: 'Projects', value: webProjectCount, Icon: Globe2 },
    { label: 'Tech Stack', detail: 'Technologies', value: technologyCount, Icon: Database },
  ];

  const viewAllProjects = () => {
    setFilter('all');
    document.getElementById('project-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <SectionWrapper id="projects">
      <div className="mx-auto max-w-7xl">
        {/* Section intro and project summary */}
        <div className="mb-8 grid gap-8 xl:grid-cols-[minmax(0,0.9fr)_minmax(34rem,1.1fr)] xl:items-center">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-8 bg-brand-400" />
              <span className="font-mono text-sm font-medium uppercase tracking-wide text-brand-300">
                05 / Projects
              </span>
            </div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Featured <span className="text-brand-300">Projects</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg">
              Applications I&apos;ve built across mobile, web, and full-stack. This is the
              development background I bring to understanding how software can be attacked and
              defended.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
            {summary.map(({ label, detail, value, Icon }) => (
              <div key={label} className="flex min-w-0 items-center gap-2.5 rounded-xl border border-brand-900/60 bg-base-surface/70 px-3 py-3 sm:gap-3 sm:px-3.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-brand-800/70 bg-brand-500/10 text-brand-300">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold leading-snug text-white sm:text-sm">
                    <span className="text-brand-300">{value}{label === 'Tech Stack' ? '+' : ''}</span>{' '}
                    {label}
                  </p>
                  <p className="mt-0.5 text-[10px] text-gray-500 sm:text-[11px]">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Category filters and view all */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="-mx-1 max-w-full overflow-x-auto pb-1">
            <div className="flex min-w-max gap-2 px-1">
              {projectFilters.map((projectFilter) => {
                const selected = filter === projectFilter.value;
                return (
                  <button
                    key={projectFilter.value}
                    type="button"
                    onClick={() => setFilter(projectFilter.value)}
                    aria-pressed={selected}
                    className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-base ${
                      selected
                        ? 'border-brand-400 bg-brand-500/15 text-brand-200 shadow-[0_0_20px_-10px_rgba(72,168,46,0.8)]'
                        : 'border-base-border bg-base-surface/60 text-gray-400 hover:border-brand-700/60 hover:text-white'
                    }`}
                  >
                    {projectFilter.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={viewAllProjects}
            className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-brand-400 px-4 py-2.5 text-sm font-semibold text-brand-200 transition hover:bg-brand-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-base"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Project cards */}
        <div id="project-grid" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Next projects callout */}
        <div className="mt-5 flex flex-col gap-4 rounded-2xl border border-brand-900/70 bg-base-surface/65 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">
          <div className="flex items-center gap-3.5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-brand-800/70 bg-brand-500/10 text-brand-300">
              <Lightbulb className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white">Looking for security work?</h3>
              <p className="mt-1 text-xs leading-relaxed text-gray-400 sm:text-sm">
                See my lab practice areas and case studies.
              </p>
            </div>
          </div>
          <a
            href="#cybersecurity"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl border border-brand-500/60 bg-brand-500/10 px-4 py-2.5 text-sm font-medium text-brand-200 transition hover:border-brand-400 hover:bg-brand-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
          >
            Explore Security Work
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </SectionWrapper>
  );
}
