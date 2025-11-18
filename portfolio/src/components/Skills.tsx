'use client';

import { motion } from 'framer-motion';

import { type SkillCategories } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { fadeIn, staggerChildren, slideUp } from '@/utils/animations';

interface SkillsProps {
  skillGroups: SkillCategories;
}

type SkillKey = keyof SkillCategories;

export default function Skills({ skillGroups }: SkillsProps) {
  const groups: { label: string; key: SkillKey }[] = [
    { label: 'Programming Languages', key: 'programmingLanguages' },
    { label: 'Web Frameworks', key: 'webFrameworks' },
    { label: 'AI & APIs', key: 'aiAndAPIs' },
    { label: 'Developer Tools', key: 'devTools' },
    { label: 'Languages', key: 'languages' },
  ];

  return (
    <section id="skills" className="scroll-mt-24">
      <motion.div
        className="rounded-[40px] border border-white/5 bg-gradient-to-br from-surface/90 via-surface to-surface/80 p-8 shadow-2xl shadow-black/20"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <header className="mb-10">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
            Skills
          </p>
          <h2 className="section-title mt-2">Full-stack & Robotics Toolkit</h2>
          <p className="section-subtitle">
            A cross-disciplinary stack spanning embedded firmware, AI APIs, and
            cloud-native web platforms.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <motion.div
              key={group.key}
              className="rounded-3xl border border-white/5 bg-white/[0.04] p-6"
              variants={staggerChildren(0.05)}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.h3 className="text-lg font-semibold" variants={slideUp}>
                {group.label}
              </motion.h3>
              <motion.div
                className="mt-4 flex flex-wrap gap-2"
                variants={staggerChildren(0.05)}
              >
                {skillGroups[group.key]?.map((skill) => (
                  <motion.div key={skill} variants={slideUp}>
                    <Badge className="border-white/10 bg-white/10 text-white">
                      {skill}
                    </Badge>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
