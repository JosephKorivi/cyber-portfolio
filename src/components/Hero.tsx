'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { ArrowRight, Mail, Download } from 'lucide-react';
import { heroData, resumeUrl } from '@/data/profile';
import { projects } from '@/data/projects';
import { skillCategories } from '@/data/skills';
import { cyberTopics } from '@/data/cybersecurity';
import { experiences } from '@/data/experience';

interface TerminalEntry {
  type: 'command' | 'output' | 'error';
  command?: string;
  lines: string[];
}

const PROMPT = 'joseph@portfolio:~$';

function buildHelpOutput(): string[] {
  return [
    'Available commands:',
    '  whoami    — Display profile summary',
    '  labs      — List security practice areas',
    '  training  — List security training',
    '  skills    — List technical skills by category',
    '  projects  — List featured projects',
    '  help      — Show this help message',
    '  clear     — Clear the terminal',
    '',
    'Tip: Click a suggestion above or type a command and press Enter.',
  ];
}

function buildWhoamiOutput(): string[] {
  return [
    `${heroData.name}`,
    heroData.roles,
    '',
    heroData.description,
  ];
}

function buildSkillsOutput(): string[] {
  const lines: string[] = [];
  skillCategories.forEach((cat) => {
    lines.push(`  ${cat.title}:`);
    lines.push(`    ${cat.skills.map((s) => s.name).join('  ')}`);
  });
  return lines;
}

function buildProjectsOutput(): string[] {
  return projects.map(
    (p) => `  ${p.id.padEnd(28)} ${p.technologies.join(', ')}`
  );
}

function buildLabsOutput(): string[] {
  return cyberTopics.map((t) => `  [${t.status}] ${t.title}`);
}

function buildTrainingOutput(): string[] {
  return experiences
    .filter((e) => e.type === 'training')
    .map((e) => `  ${e.role}${e.current ? ' (current)' : ''}`);
}

function runCommand(input: string): TerminalEntry | null {
  const trimmed = input.trim().toLowerCase();

  if (trimmed === '' ) return null;
  if (trimmed === 'clear') return { type: 'command', command: 'clear', lines: ['__CLEAR__'] };
  if (trimmed === 'help') return { type: 'output', lines: buildHelpOutput() };
  if (trimmed === 'whoami') return { type: 'output', lines: buildWhoamiOutput() };
  if (trimmed === 'labs') return { type: 'output', lines: buildLabsOutput() };
  if (trimmed === 'training') return { type: 'output', lines: buildTrainingOutput() };
  if (trimmed === 'skills') return { type: 'output', lines: buildSkillsOutput() };
  if (trimmed === 'projects') return { type: 'output', lines: buildProjectsOutput() };

  return {
    type: 'error',
    command: trimmed,
    lines: [
      `command not found: ${trimmed}`,
      "Type 'help' for available commands.",
    ],
  };
}

const suggestedCommands = ['whoami', 'labs', 'training', 'skills', 'help'];

const initialEntries: TerminalEntry[] = [
  { type: 'output', lines: buildHelpOutput() },
];

export function Hero() {
  const [entries, setEntries] = useState<TerminalEntry[]>(initialEntries);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalBodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll terminal to bottom on new entries
  useEffect(() => {
    // Leave the initial help text at the top; only follow output after a command.
    if (terminalBodyRef.current && entries !== initialEntries) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [entries]);

  const executeCommand = useCallback((cmd: string) => {
    const result = runCommand(cmd);
    if (result && result.lines[0] === '__CLEAR__') {
      setEntries([]);
      return;
    }
    if (result) {
      setEntries((prev) => [...prev, { type: 'command', command: cmd.trim(), lines: [] }, result]);
    }
    if (cmd.trim()) {
      setHistory((prev) => [...prev, cmd.trim()]);
    }
    setHistoryIndex(-1);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length === 0) return;
      const newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(newIndex);
      setInput(history[newIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (history.length === 0 || historyIndex === -1) return;
      const newIndex = historyIndex + 1;
      if (newIndex >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(newIndex);
        setInput(history[newIndex]);
      }
    }
  };

  const scrollToSection = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleClickSuggestion = (cmd: string) => {
    executeCommand(cmd);
    inputRef.current?.focus();
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-8 pt-24 lg:pb-4 lg:pt-20"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg grid-bg-fade" />
      <div className="absolute inset-0 bg-gradient-to-b from-base via-base/50 to-base" />

      {/* Subtle glow accents */}
      <div className="pointer-events-none absolute top-1/3 left-1/4 h-80 w-80 rounded-full bg-brand-500/8 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-1/3 right-1/4 h-56 w-56 rounded-full bg-accent/5 blur-[100px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
          {/* Left: text content */}
          <div className="min-w-0 animate-fade-up">
            {/* Availability badge */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-base-border bg-base-surface px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
              </span>
              <span className="font-mono text-xs text-gray-400">Open to SOC &amp; penetration testing roles</span>
            </div>

            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.5rem]">
              {heroData.name}
            </h1>

            <p className="mt-4 max-w-xl text-lg font-medium leading-snug text-brand-300 sm:text-xl">
              {heroData.headline}
            </p>

            <p className="mt-2.5 font-mono text-sm text-gray-500">{heroData.roles}</p>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-gray-400">
              {heroData.description}
            </p>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                onClick={() => scrollToSection('#cybersecurity')}
                className="btn-primary"
              >
                View Security Work
                <ArrowRight className="h-4 w-4" />
              </button>

              {resumeUrl && (
                <a href={resumeUrl} download className="btn-secondary">
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              )}

              <button
                onClick={() => scrollToSection('#contact')}
                className="btn-secondary"
              >
                <Mail className="h-4 w-4" />
                Contact Me
              </button>
            </div>
          </div>

          {/* Right: terminal panel */}
          <div className="min-w-0 animate-fade-up [animation-delay:150ms]">
            <div
              className="overflow-hidden rounded-xl border border-base-border bg-base-surface/85 shadow-2xl backdrop-blur-sm"
              onClick={() => inputRef.current?.focus()}
            >
              {/* Terminal title bar */}
              <div className="flex items-center gap-2 border-b border-base-border bg-base-elevated px-4 py-2.5">
                <div className="flex gap-1.5">
                  <span className="h-3 w-3 rounded-full bg-red-500/70" />
                  <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
                  <span className="h-3 w-3 rounded-full bg-brand-500/70" />
                </div>
                <span className="ml-2 font-mono text-xs text-gray-500">joseph@portfolio: ~ — zsh</span>
              </div>

              {/* Terminal body */}
              <div
                ref={terminalBodyRef}
                role="log"
                aria-label="Terminal output"
                tabIndex={0}
                className="h-[300px] overflow-y-auto px-4 py-3 font-mono text-[13px] leading-relaxed"
              >
                {entries.map((entry, i) => (
                  <div key={i} className="mb-1.5">
                    {entry.type === 'command' && (
                      <div className="flex items-start gap-2">
                        <span className="flex-shrink-0 text-brand-400">{PROMPT}</span>
                        <span className="break-all text-gray-200">{entry.command}</span>
                      </div>
                    )}
                    {entry.lines.map((line, j) => (
                      <div
                        key={j}
                        className={`whitespace-pre-wrap break-words pl-2 ${
                          entry.type === 'error'
                            ? 'text-red-400/80'
                            : entry.type === 'command'
                              ? ''
                              : 'text-accent-soft/75'
                        }`}
                      >
                        {line || '\u00A0'}
                      </div>
                    ))}
                  </div>
                ))}

                {/* Active input line */}
                <div className="flex items-center gap-2 rounded focus-within:ring-1 focus-within:ring-brand-400">
                  <span className="flex-shrink-0 text-brand-400">{PROMPT}</span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    className="min-w-0 flex-1 bg-transparent text-gray-200 caret-brand-400 outline-none"
                    aria-label="Terminal input"
                    aria-describedby="terminal-suggestions"
                  />
                  <span className="inline-block h-4 w-2 animate-cursor-blink bg-brand-400" />
                </div>
              </div>

              {/* Command suggestions bar */}
              <div
                id="terminal-suggestions"
                className="flex flex-wrap items-center gap-1.5 border-t border-base-border bg-base-elevated px-4 py-2.5"
              >
                <span className="mr-1 font-mono text-xs text-gray-500">try:</span>
                {suggestedCommands.map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => handleClickSuggestion(cmd)}
                    className="rounded border border-base-border bg-base-surface px-2 py-0.5 font-mono text-xs text-brand-300 transition-all duration-150 hover:border-brand-600/40 hover:bg-brand-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
