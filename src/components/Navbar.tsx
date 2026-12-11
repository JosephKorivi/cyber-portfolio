'use client';

import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X, Terminal } from 'lucide-react';
import { navLinks } from '@/data/navigation';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const isHome = usePathname() === '/';
  // Project pages sit under the Cybersecurity section.
  const currentSection = isHome ? activeSection : 'cybersecurity';
  // Section links need the home path when followed from another page.
  const toHref = (hash: string) => (isHome ? hash : `/${hash}`);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      if (!isHome) return;

      const sections = navLinks.map((link) => link.href.slice(1));
      const offset = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= offset) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isHome]);

  // Keyboard handling for mobile menu
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }

      // Trap focus inside the menu
      if (e.key === 'Tab' && mobileMenuRef.current) {
        const focusable = mobileMenuRef.current.querySelectorAll(
          'a, button'
        );
        const elements = Array.from(focusable) as HTMLElement[];
        // The close button lives in the header, so add it to the loop by hand.
        if (toggleButtonRef.current) elements.unshift(toggleButtonRef.current);
        if (elements.length === 0) return;

        const first = elements[0];
        const last = elements[elements.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    // Focus first menu item on open
    const firstLink = mobileMenuRef.current?.querySelector('a');
    setTimeout(() => firstLink?.focus(), 50);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Close the menu if the window grows to the desktop layout
  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 1024px)');
    const handleChange = () => {
      if (desktop.matches) setIsOpen(false);
    };
    desktop.addEventListener('change', handleChange);
    return () => desktop.removeEventListener('change', handleChange);
  }, []);

  // Prevent body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleNavClick = (event: React.MouseEvent, href: string) => {
    setIsOpen(false);
    // Elsewhere, let the browser follow the link to the home page.
    if (!isHome) return;
    event.preventDefault();
    // Use scrollIntoView with scroll-margin handled by CSS scroll-padding-top
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-base-border bg-base/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5 md:px-12">
          {/* Logo */}
          <a
            href={toHref('#home')}
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 font-mono text-sm font-bold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-base rounded"
          >
            <Terminal className="h-5 w-5 text-brand-400" />
            <span>jk<span className="text-brand-400">.</span>portfolio</span>
          </a>

          {/* Desktop nav — centered */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = currentSection === sectionId;
              return (
                <li key={link.href}>
                  <a
                    href={toHref(link.href)}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`inline-flex items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
                      isActive
                        ? 'text-brand-300'
                        : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile toggle */}
          <button
            ref={toggleButtonRef}
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-md p-2 text-gray-300 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      {isOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-menu"
          className="fixed inset-0 z-40 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="absolute inset-0 bg-base/95 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          />
          <nav className="relative flex h-full flex-col items-center justify-center gap-1 px-6">
            {navLinks.map((link) => {
              const sectionId = link.href.slice(1);
              const isActive = currentSection === sectionId;
              return (
                <a
                  key={link.href}
                  href={toHref(link.href)}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className={`inline-flex items-center gap-2 rounded-lg px-6 py-3 text-lg font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 ${
                    isActive ? 'text-brand-300' : 'text-gray-300 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
