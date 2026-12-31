'use client';

import { useState, type ChangeEvent, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, LoaderCircle } from 'lucide-react';

type ContactFields = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const emptyFields: ContactFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function EnglishContactForm() {
  const [fields, setFields] = useState<ContactFields>(emptyFields);
  const [isSending, setIsSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFields((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSending(true);
    setSuccess(false);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(fields),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Unable to send your message.');
      }

      setFields(emptyFields);
      setSuccess(true);
    } catch (caughtError) {
      setError(
        caughtError instanceof Error
          ? caughtError.message
          : 'Something went wrong. Please try again.'
      );
    } finally {
      setIsSending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {success && (
        <p
          role="status"
          className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/[0.07] p-4 text-sm text-emerald-300"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          Message sent. I’ll get back to you as soon as I can.
        </p>
      )}
      {error && (
        <p role="alert" className="rounded-xl border border-red-500/20 bg-red-500/[0.07] p-4 text-sm text-red-300">
          {error}
        </p>
      )}
      <div className="grid min-w-0 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="english-contact-name" className="mb-2 block text-sm text-slate-300">
            Your name
          </label>
          <input
            id="english-contact-name"
            name="name"
            autoComplete="name"
            required
            value={fields.name}
            onChange={handleChange}
            disabled={isSending}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-300/50 disabled:opacity-50"
            placeholder="Jane Smith"
          />
        </div>
        <div>
          <label htmlFor="english-contact-email" className="mb-2 block text-sm text-slate-300">
            Email address
          </label>
          <input
            id="english-contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            onChange={handleChange}
            disabled={isSending}
            className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-300/50 disabled:opacity-50"
            placeholder="jane@company.com"
          />
        </div>
      </div>
      <div>
        <label htmlFor="english-contact-subject" className="mb-2 block text-sm text-slate-300">
          Subject
        </label>
        <input
          id="english-contact-subject"
          name="subject"
          required
          value={fields.subject}
          onChange={handleChange}
          disabled={isSending}
          className="w-full rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-300/50 disabled:opacity-50"
          placeholder="Project collaboration"
        />
      </div>
      <div>
        <label htmlFor="english-contact-message" className="mb-2 block text-sm text-slate-300">
          How can I help?
        </label>
        <textarea
          id="english-contact-message"
          name="message"
          required
          rows={5}
          value={fields.message}
          onChange={handleChange}
          disabled={isSending}
          className="w-full resize-y rounded-xl border border-white/10 bg-slate-950/80 px-4 py-3 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-blue-300/50 disabled:opacity-50"
          placeholder="Tell me a little about what you’re working on…"
        />
      </div>
      <button
        type="submit"
        disabled={isSending}
        className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isSending ? (
          <>
            <LoaderCircle className="h-4 w-4 animate-spin" />
            Sending…
          </>
        ) : (
          <>
            Send message
            <ArrowUpRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  );
}
