'use client';

import { useEffect, useRef, useState } from 'react';

export interface LeadFormProps {
  /** Tyashin API origin (read by the server parent; see Contact.tsx). */
  apiUrl: string;
  /** The site's public project key (process.env.TYASHIN_API_KEY). */
  apiKey: string;
  /** Shown when the form can't take the lead (limit reached, network error). */
  fallback?: string;
  /**
   * 'launch-list' (a store that cannot sell yet): name + email only, saved in
   * the Leads inbox with source 'launch-list' and the product as the message.
   */
  variant?: 'enquiry' | 'launch-list';
  /** What the sign-up is for (the product name), recorded with the lead. */
  context?: string;
  /** The launch-list button's own words (the site's action); absent = the default. */
  submitLabel?: string;
  /**
   * Enquiry form: show the optional phone box. Every extra box loses
   * visitors, so it is there only for a business that works by phone.
   */
  askPhone?: boolean;
}

type State = 'idle' | 'sending' | 'sent' | 'error' | 'limit';

/** The path the contact-form plugin serves (aapastech-backend routes/contact.ts). */
export const LEAD_SUBMIT_PATH = '/api/v1/contact/public/submit';
/** Says whether this site asks for a bot check, and with which widget key. */
const LEAD_CONFIG_PATH = '/api/v1/contact/public/config';
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface Turnstile {
  render(el: HTMLElement, opts: Record<string, unknown>): string;
  reset(id: string): void;
}

function loadTurnstile(): Promise<Turnstile> {
  const w = window as unknown as { turnstile?: Turnstile };
  if (w.turnstile) return Promise.resolve(w.turnstile);
  return new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = TURNSTILE_SRC;
    s.async = true;
    s.onload = () => (w.turnstile ? resolve(w.turnstile) : reject(new Error('turnstile')));
    s.onerror = () => reject(new Error('turnstile'));
    document.head.appendChild(s);
  });
}

const field =
  'border-border bg-background focus:border-primary w-full rounded-md border px-3 py-2.5 text-base outline-none transition-colors';

/**
 * Sends the enquiry to Tyashin (POST /api/v1/contact/public/submit), where it
 * lands in the owner's Leads inbox. Honeypot + renderedAt feed the server's
 * spam gates. The button stays disabled until hydration, so a click before
 * the script runs can never fall back to a native GET that puts the visitor's
 * name and email in the URL. Without env (local dev) the form renders disabled.
 */
export function LeadForm({
  apiUrl,
  apiKey,
  fallback,
  variant = 'enquiry',
  context,
  submitLabel,
  askPhone = false,
}: LeadFormProps) {
  const launch = variant === 'launch-list';
  const renderedAt = useRef(0);
  const sentRef = useRef<HTMLParagraphElement>(null);
  const [ready, setReady] = useState(false);
  const [state, setState] = useState<State>('idle');
  useEffect(() => {
    renderedAt.current = Date.now();
    setReady(true);
  }, []);
  useEffect(() => {
    if (state === 'sent') sentRef.current?.focus();
  }, [state]);
  const configured = Boolean(apiUrl && apiKey);
  const checkBox = useRef<HTMLDivElement>(null);
  const checkAsked = useRef(false);
  const checkToken = useRef('');
  const resetCheck = useRef<() => void>(() => {});

  // The bot check, only on a site whose owner turned it on and only once the
  // visitor starts the form: a page view alone asks for nothing. If it cannot
  // load, the form still sends and the server decides.
  async function startCheck() {
    if (!configured || checkAsked.current) return;
    checkAsked.current = true;
    try {
      const res = await fetch(`${apiUrl.replace(/\/+$/, '')}${LEAD_CONFIG_PATH}`, {
        headers: { 'X-API-Key': apiKey },
      });
      const sitekey = (await res.json())?.data?.turnstileSiteKey as string | null | undefined;
      if (!sitekey || !checkBox.current) return;
      const turnstile = await loadTurnstile();
      const id = turnstile.render(checkBox.current, {
        sitekey,
        appearance: 'interaction-only',
        callback: (token: string) => (checkToken.current = token),
        'expired-callback': () => (checkToken.current = ''),
      });
      // A token works once: a second try needs a new one.
      resetCheck.current = () => {
        checkToken.current = '';
        turnstile.reset(id);
      };
    } catch {
      /* the server decides */
    }
  }
  const reach = fallback ? ` ${fallback}` : '';

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!configured || state === 'sending') return;
    const form = new FormData(e.currentTarget);
    const get = (k: string) => String(form.get(k) ?? '').trim();
    setState('sending');
    try {
      const res = await fetch(`${apiUrl.replace(/\/+$/, '')}${LEAD_SUBMIT_PATH}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          _apiKey: apiKey,
          name: get('name'),
          email: get('email'),
          phone: launch || !askPhone ? undefined : get('phone') || undefined,
          message: launch ? `Launch list${context ? `: ${context}` : ''}` : get('message'),
          pageUrl: window.location.href.slice(0, 500),
          source: launch ? 'launch-list' : 'contact-form',
          company_website: String(form.get('company_website') ?? ''),
          renderedAt: renderedAt.current,
          captchaToken: checkToken.current || undefined,
        }),
      });
      if (res.ok) return setState('sent');
      // 429 is also the per-IP rate limit; only the plan cap means "no more online".
      const code =
        res.status === 429
          ? await res
              .json()
              .then((b: { error?: { code?: string } }) => b?.error?.code)
              .catch(() => undefined)
          : undefined;
      resetCheck.current();
      setState(code === 'LEAD_LIMIT_REACHED' ? 'limit' : 'error');
    } catch {
      resetCheck.current();
      setState('error');
    }
  }

  if (state === 'sent')
    return (
      <p
        ref={sentRef}
        tabIndex={-1}
        role="status"
        className="bg-surface rounded-lg p-8 font-medium outline-none"
      >
        {launch ? 'Thank you. You are on the list.' : 'Thank you. Your message has been sent.'}
      </p>
    );

  return (
    <form
      method="post"
      onSubmit={onSubmit}
      onFocus={startCheck}
      aria-busy={state === 'sending'}
      className="bg-surface grid gap-5 rounded-lg p-6 sm:p-8"
    >
      <label className="grid gap-1.5 text-sm">
        <span>Name</span>
        <input
          name="name"
          required
          maxLength={100}
          autoComplete="name"
          autoCapitalize="words"
          enterKeyHint="next"
          className={field}
        />
      </label>
      <label className="grid gap-1.5 text-sm">
        <span>Email</span>
        <input
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint={launch ? 'send' : 'next'}
          className={field}
        />
      </label>
      {launch ? null : (
        <>
          {askPhone ? (
            <label className="grid gap-1.5 text-sm">
              <span>Phone (optional)</span>
              <input
                name="phone"
                type="tel"
                maxLength={30}
                autoComplete="tel"
                inputMode="tel"
                enterKeyHint="next"
                className={field}
              />
            </label>
          ) : null}
          <label className="grid gap-1.5 text-sm">
            <span>Message</span>
            <textarea name="message" rows={5} maxLength={5000} className={field} />
          </label>
        </>
      )}
      <div aria-hidden="true" className="hidden">
        <label>
          Leave this empty
          <input name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div ref={checkBox} />
      <button
        type="submit"
        disabled={!ready || !configured || state === 'sending'}
        className="btn btn-primary w-full disabled:opacity-60 sm:w-auto sm:justify-self-start"
      >
        {state === 'sending'
          ? 'Sending…'
          : launch
            ? submitLabel || 'Join the launch list'
            : 'Send message'}
      </button>
      <p role="status" className="text-muted text-sm">
        {!configured && 'The form is available on the live site.'}
        {state === 'error' && `Your message could not be sent.${reach}`}
        {state === 'limit' && `We can’t take more messages online right now.${reach}`}
      </p>
    </form>
  );
}
