'use client';
import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

import { type Education, type PersonalInfo } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { fadeIn, slideInLeft, slideInRight } from '@/utils/animations';

interface AboutProps {
  personalInfo: PersonalInfo;
  education: Education[];
}

export default function About({ personalInfo, education }: AboutProps) {
  const [photoError, setPhotoError] = useState(false);
  const currentEducation = education?.[0];
  const profilePhoto = personalInfo.photo ?? '';
  const showInitials = photoError || !profilePhoto;
  const initials =
    personalInfo.name
      ?.split(' ')
      .map((word) => word[0])
      .filter(Boolean)
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'JG';

  const paragraphs = [
    'I design and implement intelligent robotic systems that seamlessly blend embedded hardware, autonomy software, and cloud-native web platforms.',
    'My work spans mission control dashboards, real-time telemetry streaming, and field-ready control stacks that translate operator intent into safe, precise motion.',
    currentEducation
      ? `I am currently pursuing the ${currentEducation.degree} at ${currentEducation.school} with a ${currentEducation.gpa} GPA and expected graduation in ${currentEducation.endDate}.`
      : '',
    'Beyond the lab, I lead engineering teams, mentor builders, and champion developer experience so innovations move from prototype to production-ready systems.',
  ].filter(Boolean);

  return (
    <section id="about" className="scroll-mt-24">
      <motion.div
        className="grid gap-10 rounded-[40px] border border-white/5 bg-white/[0.03] p-8 shadow-2xl shadow-black/20 md:grid-cols-[320px_1fr]"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        <motion.div
          className="flex flex-col items-center gap-5"
          variants={slideInLeft}
        >
          <div className="relative h-64 w-64 overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-brand/50 via-brand/20 to-transparent">
            {showInitials ? (
              <div className="flex h-full w-full items-center justify-center text-5xl font-semibold text-white">
                {initials}
              </div>
            ) : (
              <>
                <Image
                  src={profilePhoto}
                  alt={`${personalInfo.name} portrait`}
                  fill
                  sizes="256px"
                  className="object-cover"
                  priority
                  onError={() => setPhotoError(true)}
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/20 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </>
            )}
          </div>
          <div className="text-center">
            <p className="text-2xl font-semibold">{personalInfo.name}</p>
            <p className="text-sm text-white/70">{personalInfo.title}</p>
          </div>
          <Button asChild variant="outline" className="w-full border-white/20 text-white">
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              Connect on LinkedIn
            </a>
          </Button>
        </motion.div>

        <motion.div className="space-y-5" variants={slideInRight}>
          <header>
            <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
              About
            </p>
            <h2 className="section-title mt-2">Building Intelligent Systems</h2>
            <p className="section-subtitle">
              {personalInfo.location} • {personalInfo.email}
            </p>
          </header>
          {paragraphs.map((text, index) => (
            <p key={index} className="text-base leading-relaxed text-white/75">
              {text}
            </p>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
