'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';

import { type PersonalInfo } from '@/data/portfolio';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { fadeIn, slideInLeft, slideInRight } from '@/utils/animations';

interface ContactProps {
  personalInfo: PersonalInfo;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const initialState: FormState = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact({ personalInfo }: ContactProps) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    'idle'
  );
  const [feedback, setFeedback] = useState('');
  const linkedinHandle = (() => {
    try {
      const url = new URL(personalInfo.linkedin);
      return url.pathname.replace(/\/$/, '');
    } catch {
      return personalInfo.linkedin;
    }
  })();

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!form.name || !form.email || !form.message) {
      setStatus('error');
      setFeedback('Please complete required fields.');
      return;
    }

    setStatus('loading');
    setFeedback('Sending message...');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('success');
      setFeedback('Message sent! I will reply shortly.');
      setForm(initialState);
    } catch (error) {
      console.error(error);
      setStatus('error');
      setFeedback('Something went wrong. Please try again or email me.');
    }
  };

  return (
    <section id="contact" className="scroll-mt-24">
      <motion.div
        className="grid gap-8 rounded-[40px] border border-white/5 bg-gradient-to-br from-surface/90 via-surface to-surface/80 p-8 shadow-2xl shadow-black/25 md:grid-cols-2"
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
      >
        <motion.div variants={slideInLeft} className="space-y-5">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-light">
            Contact
          </p>
          <h2 className="section-title mt-2">Let&rsquo;s collaborate</h2>
          <p className="section-subtitle">
            I respond within 24 hours about consulting, research, or product
            opportunities.
          </p>
          <div className="space-y-3 text-white/80">
            <p>
              Email:{' '}
              <a
                href={`mailto:${personalInfo.email}`}
                className="text-brand-light underline"
              >
                {personalInfo.email}
              </a>
            </p>
            <p>
              Phone:{' '}
              <a
                href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                className="text-brand-light underline"
              >
                {personalInfo.phone}
              </a>
            </p>
            <p>
              LinkedIn:{' '}
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="text-brand-light underline"
              >
                {linkedinHandle}
              </a>
            </p>
            <p>
              GitHub:{' '}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noreferrer"
                className="text-brand-light underline"
              >
                {personalInfo.github.replace('https://github.com/', '')}
              </a>
            </p>
          </div>
        </motion.div>

        <motion.form
          className="space-y-4"
          onSubmit={handleSubmit}
          variants={slideInRight}
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="name" requiredMarker>
                Name
              </Label>
              <Input
                id="name"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" requiredMarker>
                Email
              </Label>
              <Input
                id="email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@email.com"
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Project inquiry"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message" requiredMarker>
              Message
            </Label>
            <Textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Tell me more about your robotics or software needs"
              required
            />
          </div>
          <div className="flex items-center gap-3">
            <Button type="submit" disabled={status === 'loading'} className="min-w-[160px]">
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </Button>
            {status !== 'idle' ? (
              <p
                className={
                  status === 'error'
                    ? 'text-sm text-rose-400'
                    : 'text-sm text-emerald-400'
                }
              >
                {feedback}
              </p>
            ) : null}
          </div>
        </motion.form>
      </motion.div>
    </section>
  );
}
