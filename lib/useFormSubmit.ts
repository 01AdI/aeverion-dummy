'use client';
import { useState, type FormEvent } from 'react';
import { SITE } from './site';

type State = { status: 'idle' | 'sending' | 'sent' | 'error'; message: string };

/**
 * Shared submit logic for the Connect and Careers forms.
 * Sends the form to `endpoint`. By default it posts multipart form data (any generic form service).
 * `toJson` posts a JSON object instead (e.g. a Zoho Flow webhook); `submit` replaces the sending step entirely
 * (it should throw if the submission failed), which the Careers form uses to talk to Zoho Recruit's web form.
 * A hidden "website" field is a honeypot: real people never fill it, bots do, and those submissions are silently dropped.
 * `extraCheck` can return an error message to stop the submit (used for the CV size and "link or CV" rules).
 */
export function useFormSubmit(
  subject: string,
  required: string[],
  extraCheck?: (fd: FormData) => string | null,
  opts: {
    endpoint?: string;
    toJson?: (fd: FormData) => Record<string, unknown> | Promise<Record<string, unknown>>;
    submit?: (fd: FormData, endpoint: string) => Promise<void>;
  } = {},
) {
  const endpoint = opts.endpoint || SITE.formEndpoint;
  const [state, setState] = useState<State>({ status: 'idle', message: '' });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    const val = (k: string) => String(fd.get(k) ?? '').trim();

    if (val('website')) return setState({ status: 'sent', message: 'Thank you. We will be in touch.' }); // honeypot
    if (required.some((k) => !val(k))) return setState({ status: 'error', message: 'Please fill in the required fields.' });
    if (!/^\S+@\S+\.\S+$/.test(val('email'))) return setState({ status: 'error', message: 'Please enter a valid email address.' });
    const problem = extraCheck?.(fd);
    if (problem) return setState({ status: 'error', message: problem });

    if (!endpoint) {
      return setState({ status: 'error', message: 'This form is not connected yet. Set its endpoint in .env.local (see README).' });
    }
    fd.delete('website');
    for (const [k, v] of Array.from(fd.entries())) if (v instanceof File && !v.name) fd.delete(k); // no file chosen
    const asJson = opts.toJson ? await opts.toJson(fd) : null;
    if (!asJson) fd.append('_subject', subject);

    setState({ status: 'sending', message: 'Sending…' });
    try {
      if (opts.submit) {
        await opts.submit(fd, endpoint);
      } else {
        const res = await fetch(
          endpoint,
          asJson
            ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(asJson) }
            : { method: 'POST', headers: { Accept: 'application/json' }, body: fd },
        );
        if (!res.ok) throw new Error(String(res.status));
      }
      form.reset();
      setState({ status: 'sent', message: 'Thank you. We have received your message and will be in touch.' });
    } catch (err) {
      setState({ status: 'error', message: err instanceof Error && err.message && !/^\d+$/.test(err.message) ? err.message : 'Something went wrong. Please try again, or email us directly.' });
    }
  }
  return { state, onSubmit };
}
