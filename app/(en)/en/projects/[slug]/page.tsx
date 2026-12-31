import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Code } from 'lucide-react';
import { englishProjects } from '@/app/lib/data/projects.en';

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return englishProjects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = englishProjects.find((item) => item.slug === slug);

  if (!project) {
    return { title: 'Project not found' };
  }

  return {
    title: project.title,
    description: project.shortDescription,
    alternates: {
      canonical: `/en/projects/${slug}`,
      languages: {
        'en-US': `/en/projects/${slug}`,
        'fr-FR': `/projects/${slug}`,
      },
    },
  };
}

export default async function EnglishProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = englishProjects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const details = [
    { title: 'The challenge', text: project.problem, number: '01' },
    { title: 'The approach', text: project.solution, number: '02' },
    { title: 'The outcome', text: project.results, number: '03' },
  ];

  return (
    <article className="min-h-screen px-5 pb-24 pt-28 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-5xl">
        <Link
          href="/en/projects"
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All projects
        </Link>

        <header className="mt-10 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.23em] text-blue-300">
            {project.category}
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-5 text-lg leading-8 text-slate-400">
            {project.shortDescription}
          </p>
        </header>

        <div className="relative mt-10 aspect-[16/9] overflow-hidden rounded-3xl border border-white/10 bg-slate-900">
          <Image
            src={project.coverImage}
            alt={`${project.title} interface`}
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 960px"
            className="object-cover"
          />
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_0.65fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.23em] text-blue-300">
              Overview
            </p>
            <p className="mt-4 text-base leading-8 text-slate-300">
              {project.description}
            </p>
            <div className="mt-10 space-y-4">
              {details.map((detail) => (
                <section
                  key={detail.number}
                  className="grid gap-3 border-t border-white/10 py-5 sm:grid-cols-[4rem_1fr]"
                >
                  <span className="text-xs tracking-widest text-blue-300">
                    {detail.number}
                  </span>
                  <div>
                    <h2 className="font-medium text-white">{detail.title}</h2>
                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      {detail.text}
                    </p>
                  </div>
                </section>
              ))}
            </div>
          </div>

          <aside className="space-y-8">
            {project.metrics && (
              <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
                <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Project highlights
                </h2>
                <div className="mt-5 space-y-4">
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="flex items-baseline justify-between gap-4 border-b border-white/[0.07] pb-3 last:border-0 last:pb-0"
                    >
                      <span className="text-sm text-slate-400">
                        {metric.label}
                      </span>
                      <span className="text-lg font-semibold text-white">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
            <section>
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                Built with
              </h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-300"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </section>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-medium text-white transition hover:border-blue-300/40 hover:bg-white/[0.04]"
              >
                <Code className="h-4 w-4" />
                View source on GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </aside>
        </div>
      </div>
    </article>
  );
}
