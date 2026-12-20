'use client';
import Script from 'next/script';
import { useEffect, useState, useRef, type FormEvent } from 'react';
import { Send, CheckCircle } from 'lucide-react';
import { topics, inbox } from './settings';

type Turnstile = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  remove: (id: string) => void;
  reset: (id: string) => void;
};
const field =
  'mt-2 block w-full min-w-0 rounded-xl border border-white/20 bg-[#070f25] px-4 py-3 text-base font-normal text-white placeholder:text-slate-400 focus:border-amber-400';
export default function ContactForm({
  siteKey,
  ready
}: {
  siteKey?: string;
  ready: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  const [api, setApi] = useState<Turnstile>();
  const [token, setToken] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!api || !box.current || !siteKey || sent) return;
    const id = api.render(box.current, {
      sitekey: siteKey,
      theme: 'dark',
      size: box.current.clientWidth < 300 ? 'compact' : 'flexible',
      action: 'contact',
      callback: (value: string) => {
        setToken(value);
      },
      'expired-callback': () => setToken(''),
      'error-callback': () => {
        setToken('');
        setError('Verification failed. Reload the page or email us directly.');
      }
    });
    widget.current = id;
    return () => {
      api.remove(id);
      widget.current = null;
    };
  }, [api, siteKey, sent]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!ready || !siteKey) {
      const subject = encodeURIComponent('Metanews contact — ' + data.topic);
      const body = encodeURIComponent(
        [data.name, data.email, '', data.message].join('\r\n')
      );
      window.location.href = `mailto:${inbox}?subject=${subject}&body=${body}`;
      return;
    }
    if (!token) return;
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, token }),
        signal: AbortSignal.timeout(30000)
      });
      if (response.ok && (await response.json()).ok === true) {
        setSent(true);
        return;
      }
      setError(
        response.status === 403
          ? 'Please verify again.'
          : response.status === 400
          ? 'Check your name, email and message.'
          : 'We couldn’t send your message. Please retry or email us directly.'
      );
    } catch {
      setError('We couldn’t confirm delivery. Please check your connection.');
    } finally {
      setBusy(false);
      setToken('');
      if (widget.current) api?.reset(widget.current);
    }
  }
  if (sent)
    return (
      <div className="mn-box p-8" role="status">
        <CheckCircle className="mb-5 text-emerald-400" size={36} />
        <h2>Message sent</h2>
        <p>Thank you for contacting Metanews.</p>
        <button className="mn-secondary mt-5" onClick={() => setSent(false)}>
          Send another message
        </button>
      </div>
    );
  return (
    <form
      method="post"
      onSubmit={submit}
      className="mn-box grid min-w-0 gap-5 p-4 text-sm font-semibold sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="min-w-0">
          Name
          <input
            className={field}
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            placeholder="Your name"
          />
        </label>
        <label className="min-w-0">
          Email address
          <input
            className={field}
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label>
        Topic
        <select className={field} name="topic">
          {topics.map(t => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea
          className={field}
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={3000}
          placeholder="How can we help?"
        />
      </label>
      <div className="font-normal text-slate-300">
        Never share passwords, private keys or recovery phrases.{' '}
        <a className="underline" href="/privacy-policy">
          Privacy Policy
        </a>
      </div>
      {ready && siteKey ? (
        <>
          <Script
            src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
            onReady={() =>
              setApi((window as Window & { turnstile?: Turnstile }).turnstile)
            }
            onError={() =>
              setError('Verification couldn’t load. Please email us directly.')
            }
          />
          <div ref={box} className="min-w-0" />
        </>
      ) : (
        <div role="status" className="text-amber-300">
          Send the draft in your email app. If it doesn’t open, use the address
          below.{' '}
          <a className="underline" href={'mailto:' + inbox}>
            Email us directly
          </a>
          .
        </div>
      )}
      {error && (
        <div role="alert" className="text-red-300">
          {error}
        </div>
      )}
      <button
        className="mn-action disabled:opacity-50"
        type="submit"
        disabled={busy || Boolean(ready && siteKey && !token)}
      >
        {!ready || !siteKey
          ? 'Open email draft'
          : busy
          ? 'Sending…'
          : 'Send message'}
        <Send size={17} />
      </button>
    </form>
  );
}
