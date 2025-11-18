'use client';

import { type PersonalInfo } from '@/data/portfolio';
import { Button } from '@/components/ui/button';

interface FooterProps {
  personalInfo: PersonalInfo;
}

export default function Footer({ personalInfo }: FooterProps) {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-surface/80 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 text-center text-sm text-white/60 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-medium text-white">
            © {year} {personalInfo.name}
          </p>
          <p>Built with Next.js, TypeScript, Tailwind CSS & Framer Motion.</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-white">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-light"
          >
            GitHub
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-light"
          >
            LinkedIn
          </a>
          <a
            href={personalInfo.portfolio}
            target="_blank"
            rel="noreferrer"
            className="hover:text-brand-light"
          >
            Portfolio
          </a>
        </div>
        <Button variant="outline" className="border-white/20 text-white" onClick={scrollToTop}>
          Back to top
        </Button>
      </div>
    </footer>
  );
}
