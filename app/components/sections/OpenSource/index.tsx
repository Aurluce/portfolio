'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent } from '@/app/components/ui/card';
import { Star, GitFork, Code, Users } from 'lucide-react';

const stats = [
  { icon: Star, value: '24', label: 'Stars' },
  { icon: GitFork, value: '12', label: 'Forks' },
  { icon: Code, value: '8', label: 'Repositories' },
  { icon: Users, value: '6', label: 'Contributors' },
];

const repos = [
  { name: 'cybershield-ai', description: 'Plateforme intelligente de détection de menaces cybersécurité', stars: 12, forks: 5 },
  { name: 'hiremind-ai', description: 'Plateforme de recrutement intelligent avec IA', stars: 8, forks: 3 },
  { name: 'portfolio-archile', description: 'Portfolio moderne avec intégration IA', stars: 4, forks: 4 },
];

export const OpenSource = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">Open Source</h2>
            <p className="text-gray-400 mt-4 text-base md:text-lg">Contributions et projets communautaires</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <Card className="bg-gray-900/30 border-gray-800 text-center">
                <CardContent className="p-3 sm:p-4 md:p-6">
                  <stat.icon className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {repos.map((repo, index) => (
            <ScrollReveal key={repo.name} delay={0.3 + index * 0.1}>
              <Card className="bg-gray-900/30 border-gray-800 hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-4 sm:p-5 md:p-6 space-y-2 sm:space-y-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <Code className="w-5 h-5 flex-shrink-0 text-gray-400" />
                    <h3 className="min-w-0 break-words font-semibold text-white">{repo.name}</h3>
                  </div>
                  <p className="text-sm text-gray-400">{repo.description}</p>
                  <div className="flex gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-4 h-4" />
                      {repo.forks}
                    </span>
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