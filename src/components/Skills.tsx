'use client';

import { useMemo, useState } from 'react';
import {
  Cloud,
  Code2,
  Database,
  Layout,
  Server,
  Shield,
  Terminal,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { projects } from '@/data/projects';
import {
  skillCategories,
  skillLevelMeta,
  type Skill,
  type SkillLevel,
} from '@/data/skills';
import { SectionWrapper } from './SectionWrapper';

const iconMap: Record<string, LucideIcon> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  cloud: Cloud,
  shield: Shield,
  wrench: Wrench,
};

const categoryFilters = [
  { value: 'all', label: 'All Skills' },
  { value: 'cybersecurity', label: 'Cybersecurity' },
  { value: 'development', label: 'Development' },
  { value: 'frontend', label: 'Frontend & Mobile' },
  { value: 'backend', label: 'Backend' },
  { value: 'data-cloud', label: 'Database & Cloud' },
  { value: 'tools', label: 'Tools & Others' },
];

const categoryGroups: Record<string, string[]> = {
  development: ['Programming'],
  frontend: ['Frontend & Mobile'],
  backend: ['Backend'],
  'data-cloud': ['Databases & Storage', 'Cloud & DevOps'],
  cybersecurity: ['SOC & Security Monitoring', 'Cybersecurity & Systems'],
  tools: ['Other Technical Areas'],
};

const categoryDescriptions: Record<string, string> = {
  Programming: 'Languages I use to build applications and solve problems.',
  'Frontend & Mobile': 'Building modern, responsive web and mobile interfaces.',
  Backend: 'Developing APIs and dependable backend services.',
  'Databases & Storage': 'Working with relational and NoSQL databases.',
  'Cloud & DevOps': 'Deploying, automating, and managing applications.',
  'SOC & Security Monitoring': 'Detecting, triaging, and investigating events with SIEM, IDS, and endpoint telemetry.',
  'Cybersecurity & Systems': 'Analyzing, testing, and securing systems through labs and training.',
  'Other Technical Areas': 'Tools and concepts that support my work.',
};

const skillLevelOrder: SkillLevel[] = [
  'practical',
  'intermediate',
  'foundational',
  'learning',
];

// A category shows the median level of its skills (the lower one on a tie).
function categoryLevel(skills: Skill[]): SkillLevel {
  const ranks = skills.map((skill) => skillLevelOrder.indexOf(skill.level)).sort((a, b) => a - b);
  return skillLevelOrder[ranks[Math.floor(ranks.length / 2)]] ?? 'foundational';
}

const skillLogos: Record<string, { slug: string; color: string }> = {
  Python: { slug: 'python', color: '3776AB' },
  JavaScript: { slug: 'javascript', color: 'F7DF1E' },
  TypeScript: { slug: 'typescript', color: '3178C6' },
  Go: { slug: 'go', color: '00ADD8' },
  Java: { slug: 'openjdk', color: 'ED8B00' },
  React: { slug: 'react', color: '61DAFB' },
  'Next.js': { slug: 'nextdotjs', color: 'FFFFFF' },
  'React Native': { slug: 'react', color: '61DAFB' },
  Flutter: { slug: 'flutter', color: '02569B' },
  'Node.js': { slug: 'nodedotjs', color: '5FA04E' },
  'Express.js': { slug: 'express', color: 'FFFFFF' },
  NestJS: { slug: 'nestjs', color: 'E0234E' },
  'Java Spring Boot': { slug: 'springboot', color: '6DB33F' },
  Hibernate: { slug: 'hibernate', color: '59666C' },
  PostgreSQL: { slug: 'postgresql', color: '4169E1' },
  MongoDB: { slug: 'mongodb', color: '47A248' },
  Redis: { slug: 'redis', color: 'FF4438' },
  Docker: { slug: 'docker', color: '2496ED' },
  Kubernetes: { slug: 'kubernetes', color: '326CE5' },
  Vercel: { slug: 'vercel', color: 'FFFFFF' },
  'GitHub Actions': { slug: 'githubactions', color: '2088FF' },
  Linux: { slug: 'linux', color: 'FCC624' },
  'Kali Linux': { slug: 'kalilinux', color: '557C94' },
  Wireshark: { slug: 'wireshark', color: '1679A7' },
  'Burp Suite': { slug: 'burpsuite', color: 'FF6633' },
  Git: { slug: 'git', color: 'F05032' },
  GitHub: { slug: 'github', color: 'FFFFFF' },
  'Cisco Packet Tracer': { slug: 'cisco', color: '1BA0D7' },
  'Gemini API': { slug: 'googlegemini', color: '8E75B2' },
};

// The CDN has no Amazon logos, so these use local icons.
const skillIcons: Record<string, LucideIcon> = {
  AWS: Cloud,
  'AWS RDS': Database,
  'Amazon S3': Database,
  'ECS Fargate': Server,
};

function skillMark(name: string) {
  const words = name.split(/[\s.+/&-]+/).filter(Boolean);
  return (words.length > 1
    ? words.slice(0, 2).map((word) => word.charAt(0)).join('')
    : name.slice(0, 2)
  ).toUpperCase();
}

function SkillLogo({ name, level }: { name: string; level: SkillLevel }) {
  const [imageFailed, setImageFailed] = useState(false);
  const logo = skillLogos[name];
  const meta = skillLevelMeta[level];
  const LocalIcon = skillIcons[name];

  return (
    <span className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border ${meta.mark}`}>
      {logo && !imageFailed ? (
        // A tiny remote SVG; next/image would add nothing here.
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`https://cdn.simpleicons.org/${logo.slug}/${logo.color}`}
          alt=""
          width="18"
          height="18"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
          className="h-[18px] w-[18px] object-contain"
        />
      ) : LocalIcon ? (
        <LocalIcon className="h-4 w-4" aria-hidden="true" />
      ) : (
        <span className="font-mono text-[10px] font-semibold" aria-hidden="true">
          {skillMark(name)}
        </span>
      )}
    </span>
  );
}

export function Skills() {
  const [filter, setFilter] = useState('all');

  const filteredCategories = useMemo(() => {
    if (filter === 'all') return skillCategories;
    const categoryTitles = categoryGroups[filter] ?? [];
    return skillCategories.filter((category) => categoryTitles.includes(category.title));
  }, [filter]);

  const technologyCount = new Set(
    skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)),
  ).size;

  return (
    <SectionWrapper id="skills">
      <div className="mx-auto max-w-7xl">
        {/* Section intro */}
        <div className="mb-8 grid gap-8 xl:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] xl:items-stretch">
          <div className="flex min-w-0 flex-col justify-center">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-px w-8 bg-brand-400" />
              <span className="font-mono text-sm font-medium uppercase tracking-wide text-brand-300">
                03 / Skills
              </span>
            </div>
            <h2 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.25rem]">
              Technical <span className="text-brand-300">Skills</span>
            </h2>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-gray-400 md:text-lg">
              Cybersecurity skills first, supported by the software development experience behind
              them.
            </p>

            {/* Proficiency legend */}
            <div className="mt-5 grid grid-cols-2 gap-3 rounded-xl border border-base-border bg-base-surface/65 p-4 sm:grid-cols-4 sm:gap-2">
              {skillLevelOrder.map((level) => {
                const meta = skillLevelMeta[level];
                return (
                  <div key={level} className="flex min-w-0 items-start gap-2.5">
                    <span className={`mt-1 h-3 w-3 shrink-0 rounded-full ${meta.dot}`} />
                    <div className="min-w-0">
                      <p className={`text-xs font-medium leading-4 ${meta.color}`}>{meta.label}</p>
                      <p className="mt-0.5 text-[11px] leading-4 text-gray-500">{meta.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Terminal-style learning summary */}
          <div className="relative isolate min-w-0 overflow-hidden rounded-2xl border border-brand-700/50 bg-[#050907] shadow-[0_18px_70px_-38px_rgba(38,137,13,0.55)]">
            <div className="pointer-events-none absolute -right-16 -top-20 z-0 h-64 w-64 rounded-full bg-brand-500/15 blur-3xl" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0 opacity-[0.08] [background-image:linear-gradient(transparent_50%,rgba(72,168,46,0.16)_50%)] [background-size:100%_4px]"
            />

            <div className="relative z-10">
              {/* Terminal window chrome */}
              <div className="flex items-center justify-between gap-3 border-b border-brand-900/70 bg-base-elevated/70 px-4 py-3 sm:px-5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-brand-400 shadow-[0_0_8px_rgba(72,168,46,0.65)]" />
                  </div>
                  <span className="h-4 w-px bg-base-border" />
                  <Terminal className="h-4 w-4 shrink-0 text-brand-300" aria-hidden="true" />
                  <span className="truncate font-mono text-[11px] text-gray-400 sm:text-xs">
                    joseph@portfolio: ~/skills
                  </span>
                </div>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-brand-700/40 bg-brand-500/10 px-2 py-1 font-mono text-[9px] tracking-wider text-brand-300 sm:text-[10px]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-brand-400" />
                  ONLINE
                </span>
              </div>

              <div className="p-4 sm:p-5">
                {/* Command and output */}
                <div className="rounded-xl border border-brand-900/70 bg-black/35 p-4 font-mono sm:p-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm">
                    <span className="text-brand-300">joseph@portfolio:~$</span>
                    <span className="text-gray-100">skills --overview</span>
                    <span
                      aria-hidden="true"
                      className="inline-block h-4 w-2 animate-cursor-blink bg-brand-300"
                    />
                  </div>

                  <div className="mt-4 border-l border-brand-500/50 pl-3 sm:pl-4">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-gray-500 sm:text-[11px]">
                      Skill matrix loaded
                    </p>
                    <p className="mt-1 text-xs text-brand-300 sm:text-sm">
                      status: <span className="text-gray-200">continuously learning</span>
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((segment) => (
                      <span
                        key={segment}
                        className="h-1 flex-1 rounded-full bg-brand-400/80"
                      />
                    ))}
                    <span className="ml-2 text-[10px] text-brand-300">READY</span>
                  </div>
                </div>

                {/* Live portfolio metrics */}
                <div className="mt-4 grid grid-cols-2 gap-y-4 sm:grid-cols-4 sm:gap-0">
                  <div className="sm:border-r sm:border-base-border/80 sm:pr-3">
                    <p className="text-2xl font-bold leading-none text-brand-300">{technologyCount}+</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-gray-400">Skills &amp; tools</p>
                  </div>
                  <div className="sm:border-r sm:border-base-border/80 sm:px-3">
                    <p className="text-2xl font-bold leading-none text-brand-300">{skillCategories.length}</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-gray-400">Skill areas</p>
                  </div>
                  <div className="sm:border-r sm:border-base-border/80 sm:px-3">
                    <p className="text-2xl font-bold leading-none text-brand-300">{projects.length}</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-gray-400">Projects</p>
                  </div>
                  <div className="sm:pl-3">
                    <p className="text-lg font-bold leading-6 text-brand-300">Security</p>
                    <p className="mt-1.5 text-[11px] leading-relaxed text-gray-400">Current focus</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Category filters */}
        <div className="-mx-1 mb-6 overflow-x-auto pb-2 lg:overflow-visible">
          <div className="flex min-w-max gap-2 px-1 lg:min-w-0 lg:flex-wrap">
            {categoryFilters.map((categoryFilter) => {
              const isSelected = filter === categoryFilter.value;
              return (
                <button
                  key={categoryFilter.value}
                  type="button"
                  onClick={() => setFilter(categoryFilter.value)}
                  aria-pressed={isSelected}
                  className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-base ${
                    isSelected
                      ? 'border-brand-400 bg-brand-500/15 text-white shadow-[0_0_20px_-10px_rgba(72,168,46,0.8)]'
                      : 'border-base-border bg-base-surface/60 text-gray-400 hover:border-brand-700/60 hover:text-gray-100'
                  }`}
                >
                  {categoryFilter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill category cards */}
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredCategories.map((category) => {
            const Icon = iconMap[category.icon] ?? Code2;
            const level = categoryLevel(category.skills);
            const levelMeta = skillLevelMeta[level];
            const strength = skillLevelOrder.length - skillLevelOrder.indexOf(level);

            return (
              <article
                key={category.title}
                className={`group relative overflow-hidden rounded-2xl border border-brand-900/60 bg-base-surface/55 p-5 transition duration-300 hover:-translate-y-0.5 hover:border-brand-700/70 hover:bg-base-surface/90 ${
                  category.title === 'Other Technical Areas' ? 'xl:col-span-3' : ''
                }`}
              >
                <div className="mb-5 flex items-start gap-3">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-brand-800/80 bg-brand-500/10 text-brand-300 transition-colors group-hover:border-brand-600/70 group-hover:bg-brand-500/15">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>

                  <div className="min-w-0 flex-1 pt-0.5">
                    <h3 className="text-base font-semibold text-white">{category.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-gray-400">
                      {categoryDescriptions[category.title]}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${levelMeta.badge}`}>
                      {levelMeta.shortLabel}
                    </span>
                    <span className="flex gap-1" role="img" aria-label={`${levelMeta.shortLabel} level`}>
                      {[1, 2, 3, 4].map((segment) => (
                        <span
                          key={segment}
                          className={`h-1.5 w-3 rounded-sm ${segment <= strength ? levelMeta.dot : 'bg-base-border'}`}
                        />
                      ))}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => {
                    const meta = skillLevelMeta[skill.level];
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 rounded-lg border border-base-border/80 bg-base-elevated/75 py-1.5 pl-1.5 pr-3 text-xs font-medium text-gray-200 transition-colors hover:border-base-border-hover"
                        title={meta.label}
                      >
                        <SkillLogo name={skill.name} level={skill.level} />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>

              </article>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
