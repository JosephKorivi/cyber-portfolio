import { Mail, ArrowRight, FileText } from 'lucide-react';
import { SectionWrapper, SectionHeading } from './SectionWrapper';
import { SocialIcon } from './SocialIcon';
import { socialLinks, contactData, resumeUrl } from '@/data/profile';

export function Contact() {
  return (
    <SectionWrapper id="contact">
      <div className="mx-auto max-w-4xl">
        <SectionHeading
          eyebrow="contact"
          title="Let's Connect"
          description={contactData.heading}
          align="center"
        />

        <div className="mt-8 text-center">
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-400">
            {contactData.subheading}
          </p>
        </div>

        {/* Primary CTA */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <a href={`mailto:${contactData.email}`} className="btn-primary text-base">
            <Mail className="h-5 w-5" />
            Send an Email
            <ArrowRight className="h-4 w-4" />
          </a>
          {resumeUrl && (
            <a href={resumeUrl} download className="btn-secondary">
              <FileText className="h-4 w-4" />
              Download Resume
            </a>
          )}
        </div>

        {/* Social links grid */}
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.icon === 'mail' ? undefined : '_blank'}
              rel={link.icon === 'mail' ? undefined : 'noopener noreferrer'}
              className="card-surface card-surface-hover flex items-center gap-3 p-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-base-border bg-base-elevated">
                <SocialIcon name={link.icon} className="h-5 w-5 text-brand-400" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{link.label}</p>
                <p className="truncate text-xs text-gray-500">{link.handle}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
