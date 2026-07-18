'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Lightbulb, Code, Users } from 'lucide-react';

const philosophies = [
  {
    icon: Lightbulb,
    title: 'Approche Centrée sur le Problème',
    description: 'Je commence systématiquement par analyser et comprendre le problème business avant toute implémentation technique. La technologie doit servir une solution, pas l\'inverse.',
  },
  {
    icon: Code,
    title: 'Architecture & Qualité',
    description: "Je privilégie des architectures propres, maintenables et évolutives. Un code de qualité aujourd'hui est un gain de temps considérable demain.",
  },
  {
    icon: Users,
    title: 'Expérience Utilisateur',
    description: "Chaque interaction compte. Je conçois des interfaces intuitives et performantes qui placent l'utilisateur au centre de l'expérience.",
  },
];

export const Philosophy = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">Ma Philosophie de Travail</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-base md:text-lg">
              Les principes qui guident chaque projet et garantissent des résultats exceptionnels
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {philosophies.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.15}>
              <Card className="bg-gray-900/30 border-gray-800 hover:border-primary/30 transition-all duration-300 h-full group">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-6 h-6 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-400 text-base leading-relaxed">
                    {item.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};