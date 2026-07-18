'use client';

import { motion } from 'framer-motion';
import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent } from '@/app/components/ui/card';

const stats = [
  { value: '3+', label: "Années d'expérience" },
  { value: '15+', label: 'Projets réalisés' },
  { value: '10+', label: 'Technologies maîtrisées' },
  { value: '100%', label: 'Engagement qualité' },
];

export const About = () => {
  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
            <ScrollReveal>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">About Me</h2>
            </ScrollReveal>

            <ScrollReveal delay={0.1}>
              <div className="space-y-3 sm:space-y-4 text-gray-300 leading-relaxed">
                <p className="text-base sm:text-lg font-semibold text-white">
                  Ingénieur logiciel , je transforme des défis
                  complexes en solutions technologiques élégantes et performantes.
                </p>
                <p className="text-sm sm:text-base">
                  Avec une expertise en développement full stack et une passion pour l'innovation,
                  je conçois des applications web, des systèmes intelligents et des architectures
                  cloud qui répondent aux besoins réels des entreprises.
                </p>
                <p className="text-sm sm:text-base">
                  Mon approche allie rigueur technique, créativité et vision stratégique pour
                  livrer des produits qui génèrent un impact mesurable.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <div className="flex justify-center lg:justify-start gap-4 pt-2 sm:pt-4">
                <div className="flex items-center gap-2 text-xs sm:text-sm text-gray-400">
                  <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse" />
                  Available for freelance
                </div>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.2} direction="right">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Card className="bg-gray-900/50 border-gray-800 hover:border-blue-500/50 transition-all duration-300">
                    <CardContent className="p-4 sm:p-6 text-center">
                      <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-500">
                        {stat.value}
                      </div>
                      <div className="text-[10px] sm:text-sm text-gray-400 mt-1">
                        {stat.label}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};