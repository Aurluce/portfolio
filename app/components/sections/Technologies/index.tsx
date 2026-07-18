'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Marquee } from './Marquee';

const technologies = [
  'Python',
  'TypeScript',
  'Next.js',
  'React',
  'Django',
  'Laravel',
  'MySQL',
  'PostgreSQL',
  'Docker',
  'Linux',
  'Git',
  'Tailwind CSS',
  'Redis',
  'AWS',
];

export const Technologies = () => {
  return (
    <section className="py-8 sm:py-12 border-y border-gray-800/50 bg-gray-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <ScrollReveal>
          <div className="text-center mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm text-gray-500 uppercase tracking-wider font-medium">
              Technologies Maîtrisées
            </p>
            <p className="text-xs sm:text-sm text-gray-400 mt-1">
              Outils et frameworks utilisés au quotidien
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2}>
          <Marquee items={technologies} direction="left" speed={50} />
        </ScrollReveal>

        <ScrollReveal delay={0.3}>
          <Marquee items={technologies} direction="right" speed={60} />
        </ScrollReveal>
      </div>
    </section>
  );
};