'use client';

import { ArrowRight } from 'lucide-react';
import { SectionWrapper } from './SectionWrapper';

const milestones = [
  {
    num: '01',
    title: 'Software Engineering',
    description: 'Built full-stack and mobile applications, so I know how the systems under test are put together.',
  },
  {
    num: '02',
    title: 'Systems & Networking',
    description:
      'Studying operating systems, Linux, network protocols, and traffic analysis.',
  },
  {
    num: '03',
    title: 'Cybersecurity',
    description:
      'Built a multi-VM SOC lab with Snort 3, Wazuh, and Sysmon, ran Nmap and Wireshark analysis, and completed the PortSwigger Apprentice labs.',
  },
  {
    num: '04',
    title: 'Career Direction',
    description:
      'Seeking SOC analyst and penetration testing roles, with a focus on web and app security.',
  },
];

export function About() {
  const scrollToSecurity = () => {
    document.querySelector('#cybersecurity')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <SectionWrapper id="about">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-stretch lg:gap-16">
          {/* Left: introduction and story */}
          <div className="flex min-w-0 flex-col">
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-px w-8 bg-brand-500" />
                <span className="font-mono text-sm font-medium text-brand-400">01 / ABOUT</span>
              </div>
              <h2 className="text-2xl font-bold leading-tight text-white md:text-3xl lg:text-[2.5rem] lg:leading-[1.15]">
                From building applications to understanding how they break.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-gray-400 md:text-lg">
                I&apos;m a software developer who moved into cybersecurity, with the perspective of someone
                who has built real applications.
              </p>
            </div>

            <div className="space-y-4 text-[15px] leading-relaxed text-gray-400">
              <p>
                I&apos;ve worked across frontend, backend, mobile applications, and databases using
                technologies such as React Native, Next.js, Node.js, Java, Flutter, and Go.
              </p>
              <p>
                Building software sparked a deeper interest in how systems behave beneath the
                surface. I&apos;ve since built hands-on skills in Linux, networking, security monitoring, and
                authorized security testing, connecting my development experience with SOC work and
                application security.
              </p>
            </div>

            {/* Explore link */}
            <button
              onClick={scrollToSecurity}
              className="mt-7 inline-flex w-fit items-center gap-1.5 rounded text-sm font-medium text-brand-300 transition-colors hover:text-brand-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-base"
            >
              See My Security Work
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Right: vertical timeline */}
          <div className="min-w-0 rounded-xl border border-base-border bg-base-surface/60 p-6 lg:p-8">
            <ol className="relative flex h-full flex-col justify-between gap-6">
              {/* Vertical connecting line */}
              <div className="absolute bottom-3 left-[9px] top-3 w-px bg-gradient-to-b from-brand-500/40 via-brand-500/20 to-transparent" />

              {milestones.map((m) => (
                <li key={m.num} className="relative pl-9">
                  {/* Marker */}
                  <div className="absolute left-0 top-1 flex h-[19px] w-[19px] items-center justify-center rounded-full border border-brand-600/50 bg-base-surface">
                    <span className="h-[7px] w-[7px] rounded-full bg-brand-400" />
                  </div>

                  {/* Content */}
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold text-brand-400/70">
                      {m.num}
                    </span>
                    <h3 className="text-sm font-semibold text-white">{m.title}</h3>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{m.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
