'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

import { type Experience } from '@/data/portfolio';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { slideUp } from '@/utils/animations';

interface ExperienceCardProps {
  experience: Experience;
}

const linkLabelMap: Record<string, string> = {
  lab: 'Lab Website',
  supervisor: 'Supervisor',
  repo1: 'Repository 1',
  repo2: 'Repository 2',
  website: 'Website',
  github: 'GitHub',
};

export default function ExperienceCard({ experience }: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `experience-details-${experience.id}`;

  const duration = experience.duration
    ? experience.duration
    : `${experience.startDate ?? ''} – ${experience.endDate ?? ''}`;

  return (
    <motion.div variants={slideUp}>
      <Card className="relative overflow-hidden border-white/10 bg-white/[0.04]">
        <CardHeader>
          <CardTitle className="flex flex-col gap-1 text-2xl">
            <span>{experience.position}</span>
            <span className="text-lg text-brand-light">{experience.company}</span>
          </CardTitle>
          <p className="text-sm text-white/60">
            {duration} • {experience.location}
          </p>
        </CardHeader>
        <CardContent className="space-y-5">
          <p className="text-base text-white/75">{experience.description}</p>

          <div className={isExpanded ? 'space-y-4' : 'hidden space-y-4 md:block'} id={detailsId}>
            <ul className="list-disc space-y-2 pl-5 text-sm text-white/75">
              {experience.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech) => (
                <Badge key={tech} className="border-white/10 bg-white/5 text-white">
                  {tech}
                </Badge>
              ))}
            </div>
            {experience.links && Object.keys(experience.links).length > 0 ? (
              <div className="flex flex-wrap gap-3 text-sm">
                {Object.entries(experience.links).map(([key, value]) => (
                  <a
                    key={key}
                    href={value}
                    target="_blank"
                    rel="noreferrer"
                    className="text-brand-light underline-offset-4 transition hover:text-brand"
                  >
                    {linkLabelMap[key] ?? key}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <button
            type="button"
            className="md:hidden"
            onClick={() => setIsExpanded((prev) => !prev)}
            aria-expanded={isExpanded}
            aria-controls={detailsId}
          >
            <span className="text-sm font-semibold text-brand-light">
              {isExpanded ? 'Hide details' : 'Show details'}
            </span>
          </button>
        </CardContent>
      </Card>
    </motion.div>
  );
}
