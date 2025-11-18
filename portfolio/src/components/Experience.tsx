'use client';

import { motion } from 'framer-motion';

import { type Experience as ExperienceType } from '@/data/portfolio';
import ExperienceCard from '@/components/ExperienceCard';
import { fadeIn, staggerChildren } from '@/utils/animations';

interface ExperienceProps {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: ExperienceProps) {
  return (
    <section id="experience" className="scroll-mt-24">
      <motion.div
        className="rounded-[40px] border border-white/5 bg-white/[0.03] p-8 shadow-2xl shadow-black/20"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <header className="mb-12">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
            Experience
          </p>
          <h2 className="section-title mt-2">Leading Robotics & Full-stack Teams</h2>
          <p className="section-subtitle">
            Hands-on ownership across research labs and industry teams delivering
            telemetry, autonomy, and immersive drone experiences.
          </p>
        </header>

        <motion.div
          className="relative flex flex-col gap-8"
          variants={staggerChildren(0.15)}
        >
          <span className="absolute left-6 top-0 hidden h-full w-[2px] bg-gradient-to-b from-brand via-white/30 to-transparent md:block" />
          {experiences.map((experience) => (
            <div key={experience.id} className="md:pl-12">
              <div className="mb-4 hidden items-center gap-3 text-sm uppercase tracking-[0.3em] text-white/60 md:flex">
                <span className="h-3 w-3 rounded-full bg-brand shadow-glow" />
                {experience.company}
              </div>
              <ExperienceCard experience={experience} />
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
