import type { Metadata } from 'next';
import { ArrowUpRight, Clock3 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Journal',
  description:
    'Notes on software engineering, applied AI, cybersecurity, and building digital products.',
  alternates: {
    canonical: '/en/blog',
    languages: { 'en-US': '/en/blog', 'fr-FR': '/blog' },
  },
};

const articles = [
  {
    category: 'Applied AI',
    title: 'Building an AI-powered recruitment platform',
    summary:
      'Product decisions, system architecture, and lessons from shaping an AI-assisted hiring workflow.',
    date: 'Dec 15, 2024',
    readTime: '5 min read',
  },
  {
    category: 'Engineering',
    title: 'Deploying Django on Ubuntu',
    summary:
      'A practical walkthrough of preparing, deploying, and maintaining a Django application on a Linux server.',
    date: 'Dec 10, 2024',
    readTime: '8 min read',
  },
  {
    category: 'Cybersecurity',
    title: 'Designing CyberShield AI',
    summary:
      'An overview of the architecture behind an AI-assisted network threat detection system.',
    date: 'Dec 5, 2024',
    readTime: '10 min read',
  },
  {
    category: 'AI systems',
    title: 'Understanding retrieval-augmented generation',
    summary:
      'How retrieval and language models work together to ground answers in relevant information.',
    date: 'Nov 28, 2024',
    readTime: '6 min read',
  },
];

export default function EnglishBlogPage() {
  return (
    <div className="min-h-screen px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
            Notes from the workbench
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            Ideas, practice, and building in public.
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-400">
            Writing on software, AI, and the details that turn an idea into a
            useful product.
          </p>
        </header>

        <div className="mt-12 border-t border-white/10">
          {articles.map((article) => (
            <article
              key={article.title}
              className="group grid gap-4 border-b border-white/10 py-7 sm:grid-cols-[8rem_1fr_auto] sm:items-center sm:gap-8 sm:py-9"
            >
              <span className="text-xs font-medium text-slate-500">
                {article.date}
              </span>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                  {article.category}
                </p>
                <h2 className="mt-2 text-xl font-medium tracking-tight text-white transition group-hover:text-blue-100 sm:text-2xl">
                  {article.title}
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
                  {article.summary}
                </p>
              </div>
              <div className="flex items-center justify-between gap-5 text-xs text-slate-500 sm:justify-end">
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-600 transition group-hover:text-white" />
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-xs text-slate-600">
          Article previews are listed here; full articles are being prepared.
        </p>
      </div>
    </div>
  );
}
