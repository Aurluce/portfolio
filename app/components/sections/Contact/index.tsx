'use client';

import { useState } from 'react';
import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';
import { Mail, Phone, MapPin, Send, MessageCircle, CheckCircle, Loader2 } from 'lucide-react';
import { GitBranch } from 'lucide-react';

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'aurlucefeudjio8@gmail.com', href: 'mailto:aurlucefeudjio8@gmail.com' },
  { icon: Phone, label: 'Téléphone', value: '+237 698 032 857', href: 'tel:+237698032857' },
  { icon: MapPin, label: 'Localisation', value: 'Yaoundé, Cameroun', href: '#' },
  { icon: GitBranch, label: 'GitHub', value: '@Aurluce', href: 'https://github.com/Aurluce' },
  { icon: GitBranch, label: 'LinkedIn', value: '@aurluce-feudjio', href: 'https://linkedin.com/in/aurluce-feudjio' },
  { icon: MessageCircle, label: 'WhatsApp', value: '+237 698 032 857', href: 'https://wa.me/237698032857' },
];

export const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState('');
  
  // États pour le formulaire
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.id]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    setIsSuccess(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur lors de l'envoi");
      }

      setIsSuccess(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });

      // Réinitialiser le message de succès après 5 secondes
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur est survenue");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 px-4 sm:px-6 bg-gray-900/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <ScrollReveal>
            <h2 className="text-4xl md:text-5xl font-bold">Travaillons Ensemble</h2>
            <p className="text-gray-400 mt-4 max-w-2xl mx-auto text-base md:text-lg">
              Vous avez un projet ambitieux ? Discutons de vos objectifs et construisons ensemble des solutions innovantes qui génèrent un impact réel.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-4">
            {contactInfo.map((item, index) => (
              <ScrollReveal key={item.label} delay={index * 0.05}>
                <a
                  href={item.href}
                  target={item.label === 'GitHub' || item.label === 'LinkedIn' || item.label === 'WhatsApp' ? '_blank' : undefined}
                  rel={item.label === 'GitHub' || item.label === 'LinkedIn' ? 'noopener noreferrer' : undefined}
                  className="flex min-w-0 items-center gap-4 p-4 rounded-xl bg-gray-900/50 border border-gray-800 hover:border-primary/30 transition-all duration-300 group"
                >
                  <div className="w-10 h-10 flex-shrink-0 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-gray-500">{item.label}</p>
                    <p className="break-words text-sm text-gray-300 group-hover:text-white transition-colors">
                      {item.value}
                    </p>
                  </div>
                </a>
              </ScrollReveal>
            ))}
          </div>

          {/* Formulaire */}
          <div className="lg:col-span-2">
            <ScrollReveal>
              <Card className="bg-gray-900/50 border-gray-800">
                <CardContent className="p-4 sm:p-6 md:p-8">
                   {/* Message de succès */}
                   {isSuccess && (
                     <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl text-green-400 flex items-center gap-3">
                       <CheckCircle className="w-5 h-5 flex-shrink-0" />
                       <span className="text-sm md:text-base">Message envoyé avec succès ! Je vous répondrai dans les plus brefs délais.</span>
                     </div>
                   )}

                   {/* Message d'erreur */}
                   {error && (
                     <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 flex items-center gap-3">
                       <span className="text-sm md:text-base">❌ {error}</span>
                     </div>
                   )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-1">
                          Nom complet *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          disabled={isLoading}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                          placeholder="Votre nom"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-1">
                          Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          disabled={isLoading}
                          className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                          placeholder="votre@email.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-1">
                        Sujet *
                      </label>
                      <input
                        id="subject"
                        type="text"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        disabled={isLoading}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors disabled:opacity-50"
                        placeholder="Sujet de votre message"
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-1">
                        Message *
                      </label>
                      <textarea
                        id="message"
                        rows={5}
                        required
                        value={formData.message}
                        onChange={handleChange}
                        disabled={isLoading}
                        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors resize-none disabled:opacity-50"
                        placeholder="Décrivez votre projet..."
                      />
                    </div>

                    <Button 
                      type="submit" 
                      variant="glow" 
                      size="lg" 
                      className="w-full"
                      disabled={isLoading}
                    >
                      {isLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Envoi en cours...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4 mr-2" />
                          Envoyer le message
                        </>
                      )}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};