'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/app/components/ui/card';
import { Lightbulb, Code, Users } from 'lucide-react';

const philosophies = [
  {
    icon: Lightbulb,
    title: 'Problem First',
    description: 'Je commence toujours par comprendre le problème avant d\'écrire une seule ligne de code. La technologie est un moyen, pas une fin.',
  },
  {
    icon: Code,
    title: 'Clean Architecture',
    description: "J'accorde une importance particulière à la qualité du code, à la maintenabilité et à l'architecture pour des projets durables.",
  },
  {
    icon: Users,
    title: 'User Experience',
    description: "Chaque détail compte. L'expérience utilisateur est au cœur de mes décisions de conception et de développement.",
  },
];

export const Philosophy = () => {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">How I Build Software</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Une approche structurée pour créer des produits digitaux d'exception
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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