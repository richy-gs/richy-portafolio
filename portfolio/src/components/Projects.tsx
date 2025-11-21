'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

import { type Project } from '@/data/portfolio';
import ProjectCard from '@/components/ProjectCard';
import { Button } from '@/components/ui/button';
import { fadeIn, staggerChildren } from '@/utils/animations';

interface ProjectsProps {
  projects: Project[];
}

export default function Projects({ projects }: ProjectsProps) {
    // const categories = useMemo(
    //   () => ['All', ...Array.from(new Set(projects.map((project) => project.category)))],
    //   [projects]
    // );

  // const [activeCategory, setActiveCategory] = useState('All');
  const [activeCategory] = useState('All');
  const [sortNewest, setSortNewest] = useState(true);

  const filteredProjects = useMemo(() => {
    const subset =
      activeCategory === 'All'
        ? projects
        : projects.filter((project) => project.category === activeCategory);

    if (sortNewest) {
      return subset;
    }

    return [...subset].reverse();
  }, [projects, activeCategory, sortNewest]);

  return (
    <section id="projects" className="scroll-mt-24">
      <motion.div
        className="rounded-[40px] border border-white/5 bg-gradient-to-br from-surface/95 via-surface to-surface/85 p-8 shadow-2xl shadow-black/25"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <header className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
              Projects
            </p>
            <h2 className="section-title mt-2">From Submarines to AI Products</h2>
            {/* <p className="section-subtitle">
              Each project bridges physical systems with intuitive web
              experiences and AI copilots.
            </p> */}
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              className="border-white/20 text-white"
              onClick={() => setSortNewest((prev) => !prev)}
            >
              {sortNewest ? 'Oldest → Newest' : 'Newest → Oldest'}
            </Button>
          </div>
        </header>

        {/* <div className="mb-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={
                activeCategory === category
                  ? 'rounded-full border border-brand bg-brand/20 px-4 py-2 text-sm text-white shadow-glow'
                  : 'rounded-full border border-white/10 px-4 py-2 text-sm text-white/70 hover:text-white'
              }
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div> */}

        <motion.div
          className="grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          variants={staggerChildren(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
