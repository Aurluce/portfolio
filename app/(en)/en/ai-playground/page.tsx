import type { Metadata } from 'next';
import { EnglishPlayground } from '@/app/components/english/EnglishPlayground';

export const metadata: Metadata = {
  title: 'AI Playground',
  description:
    'Explore an interactive concept for practical AI tools by Aurluce Feudjio.',
  alternates: {
    canonical: '/en/ai-playground',
    languages: {
      'en-US': '/en/ai-playground',
      'fr-FR': '/ai-playground',
    },
  },
};

export default function EnglishAIPlaygroundPage() {
  return <EnglishPlayground />;
}
