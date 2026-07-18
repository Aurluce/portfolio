'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { skillCategories } from '@/app/lib/data/skills';
import { Card, CardContent, CardHeader, CardTitle } from '@/app/components/ui/card';

export const Skills = () => {
  return (
    <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <ScrollReveal>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">Skills & Expertise</h2>
            <p className="text-sm sm:text-base text-gray-400 mt-3 sm:mt-4">Technologies et compétences maîtrisées</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={category.name} delay={index * 0.1}>
              <Card className="bg-gray-900/30 border-gray-800 hover:border-blue-500/30 transition-all duration-300">
                <CardHeader className="p-4 sm:p-5 md:p-6 pb-2 sm:pb-3">
                  <CardTitle className="text-sm sm:text-base md:text-lg text-blue-500">
                    {category.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-4 sm:p-5 md:p-6 pt-0">
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 bg-gray-800 rounded-lg text-[10px] sm:text-xs md:text-sm text-gray-300 hover:bg-gray-700 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};