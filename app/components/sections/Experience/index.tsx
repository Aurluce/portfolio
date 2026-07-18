'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent } from '@/app/components/ui/card';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import { experiences } from '@/app/lib/data/experience';

export const Experience = () => {
  return (
    <section id="experience" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">Expérience Professionnelle</h2>
            <p className="text-gray-400 mt-4 text-base md:text-lg">Mon parcours et mes réalisations</p>
          </ScrollReveal>
        </div>

        <div className="relative">
          <div className="absolute left-[50%] top-0 bottom-0 w-0.5 bg-gray-800 hidden md:block" />

          {experiences.map((exp, index) => (
            <ScrollReveal
              key={exp.company}
              delay={index * 0.15}
              direction={index % 2 === 0 ? 'left' : 'right'}
            >
              <div className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 mb-12 last:mb-0 ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                <div className="hidden md:block absolute left-[50%] -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-gray-950" />

                <div className={`w-full md:w-[calc(50%-2rem)] ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <Card className="bg-gray-900/50 border-gray-800 hover:border-primary/30 transition-all duration-300">
                    <CardContent className="p-4 sm:p-5 md:p-6 space-y-3 sm:space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-xl font-semibold text-white">
                            {exp.company}
                          </h3>
                          <p className="text-primary font-medium">{exp.role}</p>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
                          <Briefcase className="w-5 h-5 text-gray-400" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-3 md:gap-4 text-xs sm:text-sm text-gray-400">
                        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-800/50 rounded-lg">
                          <Calendar className="w-3.5 h-3.5 text-blue-400" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5 px-2.5 py-1 bg-gray-800/50 rounded-lg">
                          <MapPin className="w-3.5 h-3.5 text-blue-400" />
                          {exp.location}
                        </span>
                      </div>

                      <p className="text-gray-300 text-sm leading-relaxed">
                        {exp.description}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-300 hover:bg-blue-500/20 transition-colors"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ul className="space-y-2.5">
                        {exp.achievements.map((achievement) => (
                          <li key={achievement} className="text-sm text-gray-300 flex items-start gap-2.5 leading-relaxed">
                            <svg className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};