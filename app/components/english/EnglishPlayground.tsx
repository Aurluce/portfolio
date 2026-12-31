'use client';

import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Bot, FileText, Lightbulb, Sparkles } from 'lucide-react';

const features = [
  {
    id: 'assistant',
    label: 'AI assistant',
    icon: Bot,
    placeholder: 'Ask a question about software or AI…',
  },
  {
    id: 'resume',
    label: 'Résumé review',
    icon: FileText,
    placeholder: 'Paste a résumé excerpt to review…',
  },
  {
    id: 'ideas',
    label: 'Idea explorer',
    icon: Lightbulb,
    placeholder: 'Describe a product idea…',
  },
] as const;

type FeatureId = (typeof features)[number]['id'];

export function EnglishPlayground() {
  const [activeFeature, setActiveFeature] = useState<FeatureId>('assistant');
  const [input, setInput] = useState('');
  const [response, setResponse] = useState('');
  const [loading, setLoading] = useState(false);

  const selectedFeature = features.find(({ id }) => id === activeFeature)!;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!input.trim()) return;

    setLoading(true);
    setResponse('');
    window.setTimeout(() => {
      setResponse(
        'This is a UI prototype. A live AI model is not connected yet, so your input has not been processed.'
      );
      setLoading(false);
    }, 500);
  }

  return (
    <div className="min-h-screen px-5 pb-24 pt-32 sm:px-8 sm:pb-32">
      <div className="mx-auto max-w-5xl">
        <header className="max-w-3xl">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-300">
            <Sparkles className="h-3.5 w-3.5" />
            Interactive concept
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-[-0.05em] text-white sm:text-6xl">
            A space to explore practical AI.
          </h1>
          <p className="mt-5 text-base leading-7 text-slate-400">
            A preview of focused tools for thinking through ideas, reviewing
            content, and working with intelligent systems.
          </p>
        </header>

        <section className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-slate-900/60">
          <div className="flex flex-wrap gap-2 border-b border-white/10 p-4 sm:p-5">
            {features.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setActiveFeature(id);
                  setResponse('');
                }}
                aria-pressed={activeFeature === id}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm transition ${
                  activeFeature === id
                    ? 'bg-white text-slate-950'
                    : 'text-slate-400 hover:bg-white/[0.06] hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-8">
            <div className="mb-6 flex min-h-44 items-center justify-center rounded-2xl border border-dashed border-white/10 bg-slate-950/60 p-6 text-center">
              {response ? (
                <p role="status" className="max-w-xl text-sm leading-6 text-slate-300">
                  {response}
                </p>
              ) : (
                <div className="max-w-sm">
                  <selectedFeature.icon className="mx-auto h-7 w-7 text-blue-300" />
                  <p className="mt-4 text-sm leading-6 text-slate-400">
                    {loading
                      ? 'Preparing the prototype response…'
                      : 'Choose a tool, add a prompt, and preview the interaction.'}
                  </p>
                </div>
              )}
            </div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <label htmlFor="playground-prompt" className="sr-only">
                Your prompt
              </label>
              <input
                id="playground-prompt"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder={selectedFeature.placeholder}
                className="min-w-0 flex-1 rounded-xl border border-white/10 bg-slate-950 px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-300/50"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {loading ? 'Working…' : 'Preview'}
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-3 text-xs leading-5 text-slate-600">
              Prototype only. Avoid entering personal or confidential
              information.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
