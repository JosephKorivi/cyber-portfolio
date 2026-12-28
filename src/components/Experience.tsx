import {
  Briefcase,
  GraduationCap,
  Calendar,
  MapPin,
  CheckCircle2,
  Cpu,
  Terminal,
  Network,
  Shield,
  Cloud,
  Layers,
  type LucideIcon,
} from 'lucide-react';
import { SectionWrapper, SectionHeading } from './SectionWrapper';
import {
  experiences,
  learningJourney,
  learningStatusMeta,
  certificates,
} from '@/data/experience';

const learningIconMap: Record<string, LucideIcon> = {
  terminal: Terminal,
  cpu: Cpu,
  network: Network,
  shield: Shield,
  cloud: Cloud,
  layers: Layers,
};

function ExperienceCard({
  experience,
  isLast,
}: {
  experience: (typeof experiences)[number];
  isLast: boolean;
}) {
  const isWork = experience.type === 'work';
  const Icon = isWork ? Briefcase : GraduationCap;
  const hasDetails = experience.responsibilities.length > 0 || experience.technologies.length > 0;

  return (
    <div className="relative pl-10">
      {/* Timeline line */}
      {!isLast && (
        <div className="absolute left-[15px] top-10 h-full w-px bg-gradient-to-b from-base-border-hover to-base-border" />
      )}

      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 flex h-8 w-8 items-center justify-center rounded-full border border-base-border bg-base-surface">
        <Icon className="h-4 w-4 text-brand-400" />
      </div>

      <div className="card-surface card-surface-hover mb-6 p-6">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-white">{experience.role}</h3>
            <p className="text-sm text-brand-400">{experience.organization}</p>
          </div>
          {experience.current && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-600/30 bg-brand-500/10 px-2.5 py-0.5 text-xs font-medium text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-400" />
              Current
            </span>
          )}
        </div>

        {(experience.startDate || experience.location) && (
          <div className="mt-2 flex flex-wrap gap-4 text-xs text-gray-500">
            {experience.startDate && (
              <span className="inline-flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                {experience.startDate} — {experience.endDate ?? 'Present'}
              </span>
            )}
            {experience.location && (
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5" />
                {experience.location}
              </span>
            )}
          </div>
        )}

        <p className="mt-4 text-sm leading-relaxed text-gray-400">{experience.description}</p>

        {hasDetails && (
        <>
        <ul className="mt-4 space-y-1.5">
          {experience.responsibilities.map((resp, i) => (
            <li key={i} className="flex gap-2 text-sm text-gray-400">
              <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-500" />
              {resp}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {experience.technologies.map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
        </div>
        </>
        )}
      </div>
    </div>
  );
}

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="experience"
          title="Experience & Training"
          description="Structured cybersecurity training, backed by professional software engineering experience."
        />

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Experience timeline */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 font-mono text-sm text-brand-400">
              <Briefcase className="h-4 w-4" />
              work-and-training/
            </h3>
            <div>
              {experiences.map((exp, i) => (
                <ExperienceCard
                  key={exp.role + exp.organization}
                  experience={exp}
                  isLast={i === experiences.length - 1}
                />
              ))}
            </div>
          </div>

          {/* Learning journey */}
          <div>
            <h3 className="mb-6 flex items-center gap-2 font-mono text-sm text-brand-400">
              <Layers className="h-4 w-4" />
              learning-journey/
            </h3>

            <div className="space-y-4">
              {learningJourney.map((item) => {
                const Icon = learningIconMap[item.icon] ?? Terminal;
                const meta = learningStatusMeta[item.status];
                return (
                  <div key={item.topic} className="card-surface card-surface-hover p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-3">
                        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-base-border bg-base-elevated">
                          <Icon className="h-5 w-5 text-brand-400" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-white">{item.topic}</h4>
                          <p className="mt-1 text-sm leading-relaxed text-gray-500">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <span className={`inline-flex flex-shrink-0 items-center gap-1.5 text-xs ${meta.color}`}>
                        <span className={`h-2 w-2 rounded-full ${meta.dot}`} />
                        {meta.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <h3 className="mb-4 mt-10 flex items-center gap-2 font-mono text-sm text-brand-400">
              <GraduationCap className="h-4 w-4" />
              certificates/
            </h3>
            <ul className="card-surface divide-y divide-base-border">
              {certificates.map((cert) => (
                <li key={cert.issuer + cert.title} className="px-5 py-3">
                  <p className="text-sm font-semibold text-white">{cert.title}</p>
                  <p className="text-xs text-gray-500">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
