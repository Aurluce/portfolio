'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { timelineEvents } from '@/app/lib/data/timeline';
import { BookOpen, Briefcase, Award, Flag } from 'lucide-react';

const getIconByType = (type: string) => {
  switch (type) {
    case 'education':
      return BookOpen;
    case 'work':
      return Briefcase;
    case 'certification':
      return Award;
    case 'milestone':
      return Flag;
    default:
      return Briefcase;
  }
};

const getColorByType = (type: string) => {
  switch (type) {
    case 'education':
      return 'bg-blue-500';
    case 'work':
      return 'bg-green-500';
    case 'certification':
      return 'bg-yellow-500';
    case 'milestone':
      return 'bg-purple-500';
    default:
      return 'bg-gray-500';
  }
};

export const Timeline = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Timeline de Carrière</h2>
            <p className="text-gray-400 text-lg">Mon parcours professionnel et éducatif</p>
          </ScrollReveal>
        </div>

        <div className="relative">
          {/* Ligne verticale centrale */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary/50 via-primary/30 to-transparent" />

          <div className="space-y-12">
            {timelineEvents.map((event, index) => {
              const Icon = getIconByType(event.type);
              const colorClass = getColorByType(event.type);
              const isLeft = index % 2 === 0;

              return (
                <ScrollReveal
                  key={event.id}
                  delay={index * 0.1}
                  direction={isLeft ? 'left' : 'right'}
                >
                  <div className="relative flex items-start gap-0 md:gap-8">
                    {/* Point sur la timeline */}
                    <div className="absolute left-8 md:left-1/2 -translate-x-1/2 z-10">
                      <div className={`w-12 h-12 ${colorClass} rounded-full flex items-center justify-center border-4 border-gray-950 shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Contenu de l'événement */}
                    <div className={`ml-20 md:ml-0 md:w-[calc(50%-2.5rem)] ${isLeft ? 'md:pr-8' : 'md:ml-auto md:pl-8'}`}>
                      <div className="bg-gray-900/50 border border-gray-800 rounded-lg p-4 sm:p-5 md:p-6 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10">
                        {/* Année */}
                        <div className="inline-block px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-semibold mb-3">
                          {event.year}
                        </div>

                        {/* Titre */}
                        <h3 className="text-xl font-bold text-white mb-2">
                          {event.title}
                        </h3>

                        {/* Description */}
                        <p className="text-gray-400 text-sm leading-relaxed">
                          {event.description}
                        </p>

                        {/* Type badge */}
                        <div className="mt-4">
                          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${colorClass} bg-opacity-20 text-white`}>
                            <Icon className="w-3 h-3" />
                            {event.type === 'education' && 'Formation'}
                            {event.type === 'work' && 'Expérience'}
                            {event.type === 'certification' && 'Certification'}
                            {event.type === 'milestone' && 'Jalon'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};