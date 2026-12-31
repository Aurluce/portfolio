import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight, MoveRight } from 'lucide-react';
import { englishProjects } from '@/app/lib/data/projects.en';

const capabilities = [
  {
    number: '01',
    title: 'Product engineering',
    description:
      'From a clear product idea to a dependable release: thoughtful architecture, polished interfaces, and maintainable code.',
  },
  {
    number: '02',
    title: 'Applied AI',
    description:
      'Practical AI features that solve a real user problem—from intelligent workflows to machine-learning-powered insights.',
  },
  {
    number: '03',
    title: 'Systems & delivery',
    description:
      'Secure backends, cloud-ready foundations, and the engineering discipline needed to keep products reliable.',
  },
];

const experience = [
  {
    period: '2024',
    role: 'Full-Stack Developer',
    company: 'SIGERIS',
    description:
      'Built software solutions for business management and helped streamline operational workflows.',
  },
  {
    period: '2023 — 2024',
    role: 'Data & Inventory Project',
    company: 'ENEO',
    description:
      'Contributed to an industrial inventory and data-management initiative, supporting logistics tracking.',
  },
  {
    period: '2024',
    role: 'Network Technician',
    company: 'SCHEKINA',
    description:
      'Supported local network installation, maintenance, equipment configuration, and end-user troubleshooting.',
  },
];

const technologies = [
  'TypeScript',
  'React',
  'Next.js',
  'Python',
  'Django',
  'PostgreSQL',
  'Docker',
  'Machine Learning',
];

export default function EnglishHome() {
  return (
    <div className="overflow-hidden">
      <section className="relative min-h-[92svh] px-5 pb-20 pt-32 sm:px-8 lg:flex lg:items-center lg:pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_76%_34%,rgba(37,99,235,0.18),transparent_38%),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:auto,100%_72px]" />
        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 sm:gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0 max-w-3xl">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/[0.07] px-4 py-2 text-xs font-medium tracking-wide text-blue-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.85)]" />
              SOFTWARE ENGINEER · YAOUNDÉ, CAMEROON
            </p>
            <h1 className="text-4xl font-semibold leading-[1.04] tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl xl:text-[5.5rem]">
              I build digital
              <span className="block bg-gradient-to-r from-blue-300 via-indigo-300 to-violet-300 bg-clip-text text-transparent">
                products with purpose.
              </span>
            </h1>
            <p className="mt-7 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">
              I’m Aurluce Feudjio—a software engineer working across full-stack
              development and applied AI. I turn complex ideas into useful,
              well-crafted products built for the real world.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/en/projects"
                className="group inline-flex items-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
              >
                Explore selected work
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/en/contact"
                className="inline-flex items-center gap-3 rounded-full border border-white/15 px-6 py-3.5 text-sm font-medium text-white transition hover:border-white/35 hover:bg-white/[0.04]"
              >
                Let’s talk
                <MoveRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-14 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-6">
              {[
                ['3+', 'years building'],
                ['15+', 'projects delivered'],
                ['10+', 'technologies'],
              ].map(([value, label]) => (
                <div key={label}>
                  <p className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {value}
                  </p>
                  <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -inset-8 rounded-[3rem] bg-blue-500/10 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900">
              <div className="relative aspect-[4/5] max-h-[620px]">
                <Image
                  src="/images/profil.jpg"
                  alt="Aurluce Feudjio, software engineer"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 42vw"
                  className="object-cover object-[50%_8%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.22em] text-blue-200">
                    Engineering with intention
                  </p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-white">
                    Thoughtful by design.
                    <br />
                    Reliable by default.
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 border-t border-white/10 bg-slate-950/80 sm:grid-cols-2">
                <div className="border-b border-white/10 p-4 sm:border-b-0 sm:border-r sm:p-5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    Focus
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-200">
                    Full-stack · AI
                  </p>
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
                    Availability
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Open to opportunities
                  </p>
                </div>
              </div>
            </div>
            <a
              href="#about"
              aria-label="Scroll to about section"
              className="absolute -bottom-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border border-white/10 bg-slate-900 text-slate-300 transition hover:text-white"
            >
              <ArrowDown className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="border-y border-white/[0.07] bg-white/[0.02] px-5 py-5 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs font-medium tracking-wide text-slate-400 sm:justify-between sm:text-sm">
          <span className="text-slate-600">TOOLS I WORK WITH</span>
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      <section id="about" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
              What I bring
            </p>
            <h2 className="mt-5 max-w-lg text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              Strong engineering.
              <span className="text-slate-500"> Clear outcomes.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-7 text-slate-400">
              Great software starts with understanding people and the problem
              they need solved. I combine technical depth with a product
              mindset to make every decision purposeful.
            </p>
          </div>
          <div className="divide-y divide-white/10 border-y border-white/10">
            {capabilities.map((capability) => (
              <article
                key={capability.number}
                className="grid gap-3 py-6 sm:grid-cols-[4rem_1fr] sm:gap-5 sm:py-7"
              >
                <span className="text-xs font-medium tracking-[0.2em] text-blue-300">
                  {capability.number}
                </span>
                <div>
                  <h3 className="text-lg font-medium text-white">
                    {capability.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                    {capability.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="work" className="border-y border-white/[0.06] bg-white/[0.02] px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
                Selected work
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Built to make a difference.
              </h2>
            </div>
            <Link
              href="/en/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white"
            >
              View all projects <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {englishProjects.map((project) => (
              <Link
                key={project.slug}
                href={`/en/projects/${project.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 transition duration-300 hover:-translate-y-1 hover:border-blue-300/30"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
                  <Image
                    src={project.coverImage}
                    alt={`${project.title} project`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 30vw"
                    className="object-cover transition duration-500 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/30 text-white backdrop-blur transition group-hover:bg-white group-hover:text-slate-950">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
                <div className="p-5 sm:p-6">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
                    {project.category}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2 min-h-12 text-sm leading-6 text-slate-400">
                    {project.shortDescription}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 3).map((technology) => (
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
      </section>

      <section id="experience" className="px-5 py-24 sm:px-8 sm:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
              Experience
            </p>
            <h2 className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-5xl">
              A foundation built through doing.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              A hands-on path across software development, data operations, and
              infrastructure—always learning, always building.
            </p>
          </div>
          <div className="border-t border-white/10">
            {experience.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[8rem_1fr] sm:gap-6 sm:py-7"
              >
                <p className="text-xs font-medium text-slate-500">
                  {item.period}
                </p>
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-medium text-white">{item.role}</h3>
                    <span className="text-xs text-blue-300">{item.company}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="px-5 pb-24 sm:px-8 sm:pb-32">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-blue-300/15 bg-[radial-gradient(ellipse_at_85%_15%,rgba(59,130,246,0.18),transparent_36%),rgba(15,23,42,0.75)] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
                Have a challenge in mind?
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.04em] text-white sm:text-5xl">
                Let’s build something meaningful.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-400 sm:text-base">
                I’m open to thoughtful collaborations, ambitious products, and
                conversations about software and AI.
              </p>
            </div>
            <Link
              href="/en/contact"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100"
            >
              Get in touch <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
