import { ArrowRight, Check, MapPin } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Reveal } from '../components/Reveal'
import { CAREER, ROLES } from '../content'
import { postJson } from '../lib/api'
import { validateApplication, type FieldErrors } from '../shared/validation'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Values = { role: string; name: string; email: string; phone: string; portfolio: string; note: string }

export function Career() {
  useDocumentTitle('Careers')
  const [values, setValues] = useState<Values>({ role: ROLES[0].slug, name: '', email: '', phone: '', portfolio: '', note: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [reference, setReference] = useState('')

  const set = (key: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: e.target.value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return
    const clientErrors = validateApplication(values)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields.')
      return
    }
    setStatus('sending')
    const res = await postJson<{ reference?: string }>('/api/applications', values)
    if (res.ok) {
      setStatus('sent')
      setReference(res.data.reference ?? '—')
    } else {
      setStatus('error')
      setMessage(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
    }
  }

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-14 text-bone md:pt-36 md:pb-20">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative grid gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow text-brass-soft">Careers</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,1.7rem+4.2vw,5.6rem)] text-bone">Build things you can point at.</h1>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-bone/60 lg:pb-2">{CAREER.intro}</p>
        </div>
      </header>

      <section className="bg-bone py-16 md:py-24">
        <div className="container-page grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow text-brass">Open roles</p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,1.4rem+2vw,3rem)] text-navy">{ROLES.length} positions, Dhaka.</h2>
              <div className="mt-8 divide-y divide-line border-y border-line">
                {ROLES.map((r) => (
                  <div key={r.slug} className="group py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                      <h3 className="font-display text-[1.45rem] text-navy">{r.title}</h3>
                      <span className="text-[10px] tracking-[0.14em] text-graphite uppercase">
                        {r.team} · {r.type}
                      </span>
                    </div>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-graphite">{r.note}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-4">
                      <span className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.1em] text-graphite/80 uppercase">
                        <MapPin className="size-3" aria-hidden /> {r.place}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setValues((v) => ({ ...v, role: r.slug }))
                          document.getElementById('apply')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                        }}
                        className="link-underline inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] text-navy uppercase"
                      >
                        Apply <ArrowRight className="size-3" aria-hidden />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal className="mt-10">
              <h3 className="eyebrow text-navy">What we offer</h3>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {CAREER.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-[13px] leading-snug text-graphite">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-brass" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div id="apply" className="scroll-mt-28">
            <Reveal delay={0.1}>
              {status === 'sent' ? (
                <div className="rounded-[var(--radius-lg)] border border-success/25 bg-white p-7">
                  <span className="inline-flex size-11 items-center justify-center rounded-full bg-success/10 text-success">
                    <Check className="size-5" aria-hidden />
                  </span>
                  <h2 className="mt-5 font-display text-[2rem] text-navy">Application received.</h2>
                  <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                    Thank you. Our team will review your work and reply within five working days.
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-bone px-4 py-2 text-[11px] tracking-[0.14em] text-navy uppercase">
                    Reference <span className="text-brass">{reference}</span>
                  </p>
                  <div className="mt-6">
                    <Button variant="outline" size="sm" onClick={() => setStatus('idle')}>
                      Send another application
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={submit} noValidate className="rounded-[var(--radius-lg)] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8">
                  <p className="eyebrow text-brass">Apply</p>
                  <h2 className="mt-3 font-display text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] text-navy">Tell us about your work.</h2>

                  <div className="mt-7 grid gap-5">
                    <Field label="Role" error={errors.role}>
                      {(p) => (
                        <Select {...p} value={values.role} onChange={set('role')}>
                          {ROLES.map((r) => (
                            <option key={r.slug} value={r.slug}>
                              {r.title} — {r.team}
                            </option>
                          ))}
                        </Select>
                      )}
                    </Field>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field label="Full name" error={errors.name}>
                        {(p) => <Input {...p} autoComplete="name" value={values.name} onChange={set('name')} placeholder="Your name" />}
                      </Field>
                      <Field label="Phone" error={errors.phone}>
                        {(p) => <Input {...p} type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} placeholder="+880 1XXX XXXXXX" />}
                      </Field>
                    </div>

                    <Field label="Email" error={errors.email}>
                      {(p) => <Input {...p} type="email" autoComplete="email" value={values.email} onChange={set('email')} placeholder="you@example.com" />}
                    </Field>

                    <Field label="Portfolio or LinkedIn" error={errors.portfolio} hint="A link starting with https://.">
                      {(p) => <Input {...p} type="url" inputMode="url" value={values.portfolio} onChange={set('portfolio')} placeholder="https://" />}
                    </Field>

                    <Field label="Short note" error={errors.note}>
                      {(p) => (
                        <Textarea {...p} value={values.note} onChange={set('note')} placeholder="A project you led, and what you did on it." className="min-h-28" />
                      )}
                    </Field>

                    {status === 'error' && message ? <FormMessage tone="error">{message}</FormMessage> : null}

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <Button type="submit" loading={status === 'sending'} iconRight={<ArrowRight className="size-4" aria-hidden />}>
                        {status === 'sending' ? 'Sending' : 'Send application'}
                      </Button>
                      <p className="max-w-[16rem] text-[11px] leading-relaxed text-graphite/80">
                        Prototype build: applications are validated and acknowledged with a reference; no applicant database is connected.
                      </p>
                    </div>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
