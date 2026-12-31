'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent } from '@/app/components/ui/card';
import { testimonials } from '@/app/lib/data/testimonials';

export const Testimonials = () => {
  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">Témoignages</h2>
            <p className="text-gray-400 mt-4 text-base md:text-lg">Ce que disent mes collaborateurs et clients</p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.id} delay={index * 0.15}>
              <Card className="bg-gray-900/50 border-gray-800 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
                <CardContent className="p-4 sm:p-5 md:p-6 flex-1 flex flex-col">
                  <div className="flex min-w-0 items-center gap-4 mb-4">
                    <div className="w-12 h-12 flex-shrink-0 rounded-full bg-primary/20 flex items-center justify-center">
                      <span className="text-xl font-bold text-primary">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="break-words font-semibold text-white">{testimonial.name}</h4>
                      <p className="break-words text-sm text-gray-400">
                        {testimonial.role} • {testimonial.company}
                      </p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed flex-1">
                    "{testimonial.quote}"
                  </p>
                  <div className="mt-4 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className="text-primary">★</span>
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