'use client';

import { ScrollReveal } from '@/app/components/animations/ScrollReveal';
import { Card, CardContent } from '@/app/components/ui/card';

const articles = [
  {
    title: 'Building an AI Recruitment Platform',
    excerpt: 'How I built HireMind AI using Next.js and OpenAI to revolutionize recruitment.',
    date: 'Dec 15, 2024',
    readTime: '5 min read',
    tags: ['AI', 'Next.js', 'OpenAI'],
  },
  {
    title: 'Deploying Django on Ubuntu',
    excerpt: 'A step-by-step guide to deploy Django applications on Ubuntu servers.',
    date: 'Dec 10, 2024',
    readTime: '8 min read',
    tags: ['Django', 'DevOps', 'Ubuntu'],
  },
  {
    title: 'How I Built CyberShield AI',
    excerpt: 'The architecture and implementation of an AI-powered threat detection system.',
    date: 'Dec 5, 2024',
    readTime: '10 min read',
    tags: ['AI', 'Cybersecurity', 'TensorFlow'],
  },
  {
    title: 'Understanding RAG Systems',
    excerpt: 'Retrieval-Augmented Generation explained with practical examples.',
    date: 'Nov 28, 2024',
    readTime: '6 min read',
    tags: ['AI', 'RAG', 'LLMs'],
  },
  {
    title: 'Machine Learning for Beginners',
    excerpt: 'A gentle introduction to machine learning concepts and algorithms.',
    date: 'Nov 20, 2024',
    readTime: '7 min read',
    tags: ['ML', 'Python', 'Tutorial'],
  },
];

export default function BlogPage() {
  return (
    <main className="pt-20 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <ScrollReveal>
            <h1 className="text-4xl md:text-5xl font-bold">Blog</h1>
            <p className="text-gray-400 mt-4">Articles sur le développement, l'IA et la technologie</p>
          </ScrollReveal>
        </div>

        <div className="space-y-6">
          {articles.map((article, index) => (
            <ScrollReveal key={article.title} delay={index * 0.1}>
              <Card className="bg-gray-900/30 border-gray-800 hover:border-primary/30 transition-all duration-300 cursor-pointer">
                <CardContent className="p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {article.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-2 hover:text-primary transition-colors">
                    {article.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">{article.excerpt}</p>
                  <div className="flex items-center gap-4 text-xs text-gray-500">
                    <span>{article.date}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>
                </CardContent>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </main>
  );
}