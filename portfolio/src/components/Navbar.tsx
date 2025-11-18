'use client';

import { useEffect, useState } from 'react';
import { Github, Linkedin, Menu, X } from 'lucide-react';

import { type PersonalInfo } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { label: 'About', href: 'about' },
  { label: 'Experience', href: 'experience' },
  { label: 'Projects', href: 'projects' },
  { label: 'Awards', href: 'awards' },
  { label: 'Contact', href: 'contact' },
];

interface NavbarProps {
  personalInfo: PersonalInfo;
}

export default function Navbar({ personalInfo }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };

    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  const resumeHref = '/docs/jesus-guerrero-cv.pdf';

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 mx-auto flex w-full max-w-6xl items-center justify-between rounded-full px-5 py-4 transition-all',
        isScrolled ? 'bg-surface/85 backdrop-blur-xl border border-white/5 mt-4' : 'mt-6'
      )}
    >
      <button
        type="button"
        className="text-lg font-semibold tracking-tight text-white"
        onClick={() => handleScroll('hero')}
      >
        {personalInfo.name}
      </button>

      <nav className="hidden items-center gap-1 text-sm font-medium text-white/80 md:flex">
        {navLinks.map((link) => (
          <button
            key={link.href}
            type="button"
            className="rounded-full px-4 py-2 text-white/80 transition hover:text-white"
            onClick={() => handleScroll(link.href)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <div className="hidden items-center gap-3 md:flex">
        <div className="flex items-center gap-2">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-2 text-white/70 transition hover:border-brand/60 hover:text-white"
          >
            <Github className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 p-2 text-white/70 transition hover:border-brand/60 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
            <span className="sr-only">LinkedIn</span>
          </a>
        </div>
        <Button asChild size="sm">
          <a href={resumeHref} target="_blank" rel="noreferrer" download>
            Download CV
          </a>
        </Button>
      </div>

      <button
        type="button"
        className="flex items-center justify-center rounded-full border border-white/10 p-2 text-white md:hidden"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label="Toggle navigation"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {isOpen ? (
        <div className="absolute inset-x-0 top-20 mx-5 flex flex-col gap-3 rounded-3xl border border-white/10 bg-surface/95 p-6 text-sm font-medium shadow-2xl shadow-black/40 md:hidden">
          {navLinks.map((link) => (
            <button
              key={link.href}
              type="button"
              className="rounded-2xl bg-white/5 px-4 py-2 text-left text-white/80"
              onClick={() => handleScroll(link.href)}
            >
              {link.label}
            </button>
          ))}
          <div className="flex gap-3">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 py-2"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex flex-1 items-center justify-center gap-2 rounded-full border border-white/10 py-2"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
          <Button asChild className="w-full">
            <a href={resumeHref} target="_blank" rel="noreferrer" download>
              Download CV
            </a>
          </Button>
        </div>
      ) : null}
    </header>
  );
}
