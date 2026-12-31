import type { Metadata } from 'next';
import { ArrowUpRight, Briefcase, GitBranch, Mail } from 'lucide-react';
import { EnglishContactForm } from '@/app/components/english/EnglishContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Aurluce Feudjio about software engineering, AI, and product collaborations.',
  alternates: {
    canonical: '/en/contact',
    languages: { 'en-US': '/en/contact', 'fr-FR': '/contact' },
  },
};

const contactLinks = [
  {
    label: 'Email',
    value: 'aurlucefeudjio8@gmail.com',
    href: 'mailto:aurlucefeudjio8@gmail.com',
    icon: Mail,
  },
  {
    label: 'GitHub',
    value: 'github.com/Aurluce',
    href: 'https://github.com/Aurluce',
    icon: GitBranch,
  },
  {
    label: 'LinkedIn',
    value: 'Connect professionally',
    href: 'https://www.linkedin.com/in/aurluce-feudjiob41575274',
    icon: Briefcase,
  },
];

export default function EnglishContactPage() {
  return (
    <div className="min-h-screen px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
            Start a conversation
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-[-0.05em] text-white sm:text-6xl">
            Have something meaningful in mind?
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-400">
            Share a little about your project, team, or idea. I’m open to
            thoughtful collaborations and new challenges.
          </p>

          <div className="mt-10 space-y-3">
            {contactLinks.map(({ label, value, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="group flex min-w-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-4 transition hover:border-blue-300/25 hover:bg-white/[0.04]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-400/10 text-blue-200">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-xs text-slate-500">{label}</span>
                  <span className="mt-1 block truncate text-sm text-slate-200">
                    {value}
                  </span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-slate-600 transition group-hover:text-white" />
              </a>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-slate-900/50 p-5 sm:p-8 lg:p-10">
          <div className="mb-7">
            <h2 className="text-xl font-semibold text-white">Send a message</h2>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              I’ll reply to the email address you provide.
            </p>
          </div>
          <EnglishContactForm />
        </div>
      </div>
    </div>
  );
}
