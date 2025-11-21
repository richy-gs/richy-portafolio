'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ExternalLink, Github } from 'lucide-react';
import { motion } from 'framer-motion';

import { type Project } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { scaleIn } from '@/utils/animations';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [expanded, setExpanded] = useState(false);

  // const hasAward = Boolean(project.award);

  return (
    <motion.div variants={scaleIn} className="h-full">
      <Card className="flex h-full flex-col overflow-hidden border-white/10 bg-white/[0.04]">
        <div className="relative h-48 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-brand/20 to-transparent" />
          <Image
            src={project.image || '/images/projects/fallback.svg'}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          />
          {/* <div className="absolute inset-0 flex items-end justify-between p-4">
            <Badge variant="accent">{project.category}</Badge>
            {hasAward ? (
              <Badge className="bg-amber-500/80 text-white">
                {project.award}
              </Badge>
            ) : null}
          </div> */}
        </div>
        <CardHeader className="flex-1">
          <CardTitle className="text-2xl">{project.title}</CardTitle>
          <p className="text-sm text-white/70">{project.description}</p>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2 text-xs text-white/70">
            {project.tags.map((tag) => (
              <Badge key={tag} className="border-white/10 bg-white/5 text-white">
                {tag}
              </Badge>
            ))}
          </div>

          <div
            className={
              expanded
                ? 'space-y-3 text-sm text-white/75'
                : 'hidden space-y-3 text-sm text-white/75 md:block'
            }
          >
            <ul className="list-disc space-y-2 pl-4">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2 text-xs uppercase tracking-wide text-white/60">
              {project.technologies.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 px-3 py-1">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.links?.github ? (
              <Button asChild variant="outline" className="flex-1 border-white/20 text-white">
                <a href={project.links.github} target="_blank" rel="noreferrer">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </a>
              </Button>
            ) : null}
            {project.links?.live ? (
              <Button asChild className="flex-1">
                <a href={project.links.live} target="_blank" rel="noreferrer">
                  <ExternalLink className="mr-2 h-4 w-4" /> Live Demo
                </a>
              </Button>
            ) : null}
          </div>

          <button
            type="button"
            className="text-sm font-semibold text-brand-light"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Hide details' : 'View details'}
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
