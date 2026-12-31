'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Button } from '@/app/components/ui/button';
import { Card, CardContent } from '@/app/components/ui/card';

type AIFeature = 'chat' | 'resume' | 'essay' | 'prompt';

const features = [
  { id: 'chat', label: 'Ask Aurluce AI', icon: '💬', placeholder: 'Ask me anything...' },
  { id: 'resume', label: 'Resume Analyzer', icon: '📄', placeholder: 'Paste your resume text...' },
  { id: 'essay', label: 'Essay AI', icon: '✍️', placeholder: 'Enter your topic...' },
  { id: 'prompt', label: 'Prompt Generator', icon: '⚡', placeholder: 'What kind of prompt?' },
];

export default function AIPlayground() {
  const [activeFeature, setActiveFeature] = useState<AIFeature>('chat');
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse('');

    try {
      // Simulation de réponse AI
      await new Promise((resolve) => setTimeout(resolve, 1500));
      setResponse(`AI response for "${input}" using ${activeFeature} feature. This is a demo placeholder response. In production, this would connect to a real AI API.`);
    } catch (error) {
      setResponse('Error: Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const currentFeature = features.find((f) => f.id === activeFeature);

  return (
    <main className="pt-20 min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <ScrollReveal>
          <div className="text-center space-y-4 mb-12">
            <h1 className="text-4xl md:text-5xl font-bold">AI Playground</h1>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Experience the power of AI through interactive demos
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="flex flex-wrap gap-3 justify-center mb-8">
            {features.map((feature) => (
              <button
                key={feature.id}
                onClick={() => setActiveFeature(feature.id as AIFeature)}
                className={`px-6 py-3 rounded-full transition-all duration-300 ${
                  activeFeature === feature.id
                    ? 'bg-primary text-white shadow-lg shadow-primary/30'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <span className="mr-2">{feature.icon}</span>
                {feature.label}
              </button>
            ))}
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <Card className="bg-gray-900/50 border-gray-800">
            <CardContent className="p-6 md:p-8">
              <div className="min-h-[200px] mb-6">
                {response ? (
                  <div className="bg-gray-800/50 rounded-xl p-4 text-gray-300 whitespace-pre-wrap">
                    {response}
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-32 text-gray-500 text-sm">
                    {loading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        <span>Thinking...</span>
                      </div>
                    ) : (
                      <span>Your AI response will appear here</span>
                    )}
                  </div>
                )}
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={currentFeature?.placeholder || 'Enter your input...'}
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-700 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors"
                />
                <Button
                  type="submit"
                  variant="glow"
                  size="lg"
                  disabled={loading || !input.trim()}
                  className="sm:w-auto w-full"
                >
                  {loading ? 'Processing...' : 'Send →'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </ScrollReveal>
      </div>
    </main>
  );
}