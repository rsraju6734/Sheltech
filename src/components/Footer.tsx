import { ArrowUpRight, Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { FOOTER, SITE } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'

export function Footer() {
  return (
    <footer className="on-dark relative overflow-hidden bg-navy-deep text-bone">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.07] blueprint-grid" />
      <div className="container-page relative">
        <div className="grid gap-14 border-b border-white/10 py-16 lg:grid-cols-[1.4fr_0.7fr_0.7fr_1fr] lg:py-20">
          <div className="max-w-md">
            <Link to="/" className="flex items-center gap-3" aria-label="Sheltech — home">
              <span aria-hidden className="flex size-8 flex-col justify-center gap-[3px]">
                <span className="h-[7px] w-full bg-brass-soft" />
                <span className="h-[7px] w-[62%] bg-white/85" />
                <span className="h-[7px] w-[78%] bg-white/45" />
              </span>
              <span className="font-display text-[20px] tracking-[0.2em]">Sheltech</span>
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-bone/60">{FOOTER.pitch}</p>
            <Newsletter />
          </div>

          {FOOTER.columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="eyebrow text-brass-soft">{col.title}</h2>
              <ul className="mt-5 space-y-1">
                {col.links.map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="link-underline inline-flex min-h-9 items-center text-[15px] text-bone/75 hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="eyebrow text-brass-soft">Head office</h2>
            <address className="mt-5 text-[15px] leading-relaxed text-bone/75 not-italic">
              {SITE.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <div className="mt-5 flex flex-col gap-1 text-[15px]">
              <a href={SITE.phoneHref} className="link-underline w-fit">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="link-underline w-fit text-bone/75">
                {SITE.email}
              </a>
            </div>
            <p className="mt-5 text-[13px] text-bone/40">{SITE.hours}</p>
          </div>
        </div>

        <div className="flex flex-col gap-6 py-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] tracking-[0.08em] text-bone/55 uppercase">
              {SITE.social.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-8 items-center gap-1 hover:text-white">
                    {s.label}
                    <ArrowUpRight className="size-3" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[12px] text-bone/45">
              {FOOTER.legal.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="link-underline inline-flex min-h-8 items-center hover:text-bone">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-2 border-t border-white/10 pt-6 text-[12px] leading-relaxed text-bone/35 sm:flex-row sm:items-start sm:justify-between">
            <p>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
            <p className="max-w-xl sm:text-right">{SITE.conceptNotice}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError('Enter a valid email address.')
      return
    }
    setError('')
    setState('sending')
    const res = await postJson('/api/subscribe', { email })
    if (res.ok) {
      setState('done')
      setEmail('')
    } else {
      setState('error')
      setError(res.error)
    }
  }

  return (
    <form onSubmit={submit} className="mt-8">
      <label htmlFor="footer-email" className="eyebrow text-bone/45">
        Project launches, occasionally
      </label>
      <div className="mt-3 flex items-center gap-2 border-b border-white/20 pb-2 focus-within:border-brass-soft">
        <input
          id="footer-email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setState('idle')
          }}
          placeholder="you@example.com"
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? 'footer-email-error' : undefined}
          className="h-9 min-w-0 flex-1 bg-transparent text-[15px] text-bone placeholder:text-bone/30 focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === 'sending'}
          className={cx('inline-flex size-8 shrink-0 items-center justify-center rounded-full transition-colors', state === 'done' ? 'bg-brass text-navy-deep' : 'bg-white/10 text-white hover:bg-brass hover:text-navy-deep')}
          aria-label="Subscribe to project news"
        >
          {state === 'done' ? <Check className="size-4" /> : <ArrowUpRight className="size-4" />}
        </button>
      </div>
      <p id="footer-email-error" role="status" className={cx('mt-2 min-h-4 text-[12px]', state === 'done' ? 'text-brass-soft' : 'text-red-300')}>
        {state === 'done' ? 'Thank you — we will be in touch.' : error}
      </p>
    </form>
  )
}
