'use client';

import { type ReactNode } from 'react';
import { useScrollReveal } from '@/hooks/useScroll';

interface SectionWrapperProps {
  id: string;
  children: ReactNode;
  className?: string;
}

export function SectionWrapper({ id, children, className = '' }: SectionWrapperProps) {
  const { ref, visible } = useScrollReveal<HTMLElement>();

  return (
    <section
      id={id}
      ref={ref}
      className={`section-padding reveal ${visible ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${align === 'center' ? 'text-center mx-auto max-w-2xl' : 'max-w-2xl'}`}>
      {eyebrow && (
        <div
          className={`mb-3 flex items-center gap-2 ${align === 'center' ? 'justify-center' : ''}`}
        >
          <span className="h-px w-8 bg-brand-500" />
          <span className="font-mono text-sm font-medium text-brand-400">{eyebrow}</span>
        </div>
      )}
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="mt-4 text-base text-gray-400 leading-relaxed md:text-lg">{description}</p>
      )}
    </div>
  );
}
