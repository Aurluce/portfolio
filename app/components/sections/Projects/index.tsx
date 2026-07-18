'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { ProjectCard } from './ProjectCard';
import { projects } from '@/app/lib/data/projects';

export const Projects = () => {
  return (
    <section id="projects" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">Featured Projects</h2>
            <p className="text-gray-400 mt-4">Des projets qui font la différence</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ScrollReveal key={project.slug} delay={index * 0.1}>
              <ProjectCard project={project} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};