'use client';

import { motion } from 'framer-motion';

import { type PersonalInfo } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { fadeIn, slideUp, staggerChildren } from '@/utils/animations';

interface HeroProps {
  personalInfo: PersonalInfo;
  projectCount: number;
  experienceCount: number;
  awardCount: number;
}

export default function Hero({
  personalInfo,
  projectCount,
  experienceCount,
  awardCount,
}: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const stats = [
    { label: 'Flagship projects', value: `${projectCount}+` },
    { label: 'Teams & labs', value: `${experienceCount}` },
    { label: 'Awards earned', value: `${awardCount}` },
  ];

  return (
    <motion.section
      id="hero"
      className="relative flex flex-col gap-10 rounded-[48px] border border-white/5 bg-gradient-to-br from-surface/90 via-surface to-surface/70 px-6 py-16 text-center shadow-2xl shadow-black/40 md:px-16"
      variants={fadeIn}
      initial="hidden"
      animate="show"
    >
      <motion.div
        className="mx-auto flex max-w-3xl flex-col gap-6"
        variants={staggerChildren(0.15)}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={slideUp}>
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-brand-light">
            Robotics • Software • Systems
          </p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
            Hi, I&apos;m{' '}
            <span className="text-brand-light">{personalInfo.name}</span>
          </h1>
          <p className="text-lg font-medium text-white/80 md:text-xl">
            {personalInfo.title}
          </p>
        </motion.div>
        <motion.p className="text-base text-white/70" variants={slideUp}>
          {personalInfo.shortBio}
        </motion.p>
        <motion.div className="flex flex-col gap-3 sm:flex-row sm:justify-center" variants={slideUp}>
          <Button size="lg" onClick={() => scrollToSection('projects')}>
            View My Work
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white"
            onClick={() => scrollToSection('contact')}
          >
            Contact Me
          </Button>
        </motion.div>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 gap-4 rounded-3xl border border-white/5 bg-white/5 p-6 text-left sm:grid-cols-3"
        variants={staggerChildren(0.1)}
        initial="hidden"
        animate="show"
      >
        {stats.map((stat) => (
          <motion.div
            key={stat.label}
            className="flex flex-col"
            variants={slideUp}
          >
            <span className="text-3xl font-semibold text-white">{stat.value}</span>
            <span className="text-sm text-white/60">{stat.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  );
}
