import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { englishProjects } from '@/app/lib/data/projects.en';

export const metadata: Metadata = {
  title: 'Selected Projects',
  description:
    'Explore selected full-stack, applied AI, cybersecurity, and fintech projects by Aurluce Feudjio.',
  alternates: {
    canonical: '/en/projects',
    languages: { 'en-US': '/en/projects', 'fr-FR': '/projects' },
  },
};

export default function EnglishProjectsPage() {
  return (
    <div className="min-h-screen px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-7xl">
        <header className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
            Selected work
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            Products built around real problems.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-400">
            A selection of projects across intelligent systems, digital
            products, and full-stack engineering.
          </p>
        </header>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {englishProjects.map((project, index) => (
            <Link
              key={project.slug}
              href={`/en/projects/${project.slug}`}
              className={`group overflow-hidden rounded-3xl border border-white/10 bg-slate-900/50 transition duration-300 hover:-translate-y-1 hover:border-blue-300/30 ${
                index === 0 ? 'md:col-span-2 md:grid md:grid-cols-2' : ''
              }`}
            >
              <div className={`relative aspect-[16/10] overflow-hidden bg-slate-800 ${
                index === 0 ? 'md:aspect-auto md:min-h-[360px]' : ''
              }`}>
                <Image
                  src={project.coverImage}
                  alt={`${project.title} project`}
                  fill
                  sizes={index === 0 ? '(max-width: 768px) 90vw, 50vw' : '(max-width: 768px) 90vw, 45vw'}
                  className="object-cover transition duration-500 group-hover:scale-[1.035]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent" />
              </div>
              <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                  {project.category}
                </p>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-slate-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white" />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  {project.description}
                </p>
                {project.metrics && (
                  <div className="mt-6 grid grid-cols-3 gap-3 border-y border-white/10 py-4">
                    {project.metrics.slice(0, 3).map((metric) => (
                      <div key={metric.label}>
                        <p className="text-lg font-semibold text-white">
                          {metric.value}
                        </p>
                        <p className="mt-1 text-[10px] leading-4 text-slate-500">
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.slice(0, 5).map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slate-400"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
