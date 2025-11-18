'use client';

import type { ComponentType } from 'react';
import { AwardIcon, Medal, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

import { type Award as AwardType } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { fadeIn, slideInLeft, slideInRight, staggerChildren } from '@/utils/animations';

interface AwardsProps {
  awards: AwardType[];
}

const iconByCategory: Record<string, ComponentType<{ className?: string }>> = {
  competition: Trophy,
  qualification: Medal,
  default: AwardIcon,
};

function getIcon(category: string) {
  if (category.toLowerCase().includes('tournament') || category.includes('@')) {
    return Trophy;
  }
  if (category.toLowerCase().includes('qualifier') || category.toLowerCase().includes('final')) {
    return Medal;
  }
  return iconByCategory.default;
}

export default function Awards({ awards }: AwardsProps) {
  return (
    <section id="awards" className="scroll-mt-24">
      <motion.div
        className="rounded-[40px] border border-white/5 bg-white/[0.03] p-8 shadow-2xl shadow-black/25"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <header className="mb-10">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
            Awards
          </p>
          <h2 className="section-title mt-2">Recognition & Milestones</h2>
          <p className="section-subtitle">
            Competitions and championships that shaped my leadership and technical
            range.
          </p>
        </header>
        <motion.div
          className="grid gap-6 md:grid-cols-3"
          variants={staggerChildren(0.1)}
        >
          {awards.map((item, index) => {
            const Icon = getIcon(item.category);
            return (
              <motion.div
                key={item.id}
                className="rounded-3xl border border-white/5 bg-gradient-to-br from-white/5 to-transparent p-6"
                variants={index % 2 === 0 ? slideInLeft : slideInRight}
              >
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-2xl bg-brand/20 p-3 text-brand-light">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-white/70">{item.date}</p>
                  </div>
                </div>
                <p className="text-sm text-white/70">{item.category}</p>
                <Badge className="mt-4 bg-emerald-500/80 text-white">
                  {item.achievement}
                </Badge>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
