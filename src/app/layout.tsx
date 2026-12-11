import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { siteUrl } from '@/data/site';
import './globals.css';

const title = 'Joseph Korivi — SOC Analyst & Penetration Testing';
const shortDescription = 'I analyze traffic, test applications, and learn how to defend them.';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

// Rendered per request so each response gets its own CSP nonce (see src/proxy.ts).
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  alternates: siteUrl ? { canonical: '/' } : undefined,
  title,
  description:
    'Cybersecurity portfolio of Joseph Korivi: security lab practice, case studies, training, and a software engineering background. Focused on SOC analysis, penetration testing, and application security.',
  keywords: [
    'Joseph Korivi',
    'Cybersecurity',
    'SOC Analyst',
    'Penetration Testing',
    'Application Security',
    'Ethical Hacking',
    'Nmap',
    'Wireshark',
    'TechByJK',
  ],
  authors: [{ name: 'Joseph Korivi' }],
  icons: { icon: { url: '/favicon.svg', type: 'image/svg+xml' } },
  openGraph: {
    type: 'website',
    title,
    description: `${shortDescription} Explore my security labs, case studies, training, and projects.`,
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description: shortDescription,
  },
};

export const viewport: Viewport = {
  themeColor: '#090B0A',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${jetbrains.variable}`}>
      <body>{children}</body>
    </html>
  );
}
