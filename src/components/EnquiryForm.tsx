import { ArrowRight, Check } from 'lucide-react'
import { useId, useRef, useState, type FormEvent } from 'react'

import { ENQUIRY_INTERESTS } from '../content'
import { postJson } from '../lib/api'
import { validateEnquiry, type FieldErrors } from '../shared/validation'
import { Button } from './Button'
import { Field, FormMessage, Input, Select, Textarea } from './Field'

type Values = { name: string; phone: string; email: string; project: string; message: string }

const empty: Values = { name: '', phone: '', email: '', project: '', message: '' }

/**
 * Lead form used by Contact, project pages and the landowner section.
 * Validation runs in the browser for instant feedback and again in the Worker,
 * which is the authority. The honeypot is invisible to people but filled by
 * naive bots, in which case the request is dropped.
 */
export function EnquiryForm({
  defaultProject = '',
  compact = false,
  heading = 'Make an enquiry',
  intro,
  className,
}: {
  defaultProject?: string
  compact?: boolean
  heading?: string
  intro?: string
  className?: string
}) {
  const id = useId()
  const [values, setValues] = useState<Values>({ ...empty, project: defaultProject })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [message, setMessage] = useState('')
  const [reference, setReference] = useState('')
  const honeypot = useRef<HTMLInputElement>(null)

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

    if (honeypot.current?.value) {
      // Silently accept, but do not send: this is a bot.
      setStatus('sent')
      setReference('ENQ-00000-0000')
      return
    }

    const clientErrors = validateEnquiry(values)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields.')
      document.getElementById(`${id}-summary`)?.focus()
      return
    }

    setStatus('sending')
    setMessage('')
    const res = await postJson<{ reference?: string }>('/api/enquiries', values)
    if (res.ok) {
      setStatus('sent')
      setReference(res.data.reference ?? '—')
    } else {
      setStatus('error')
      setMessage(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
    }
  }

  if (status === 'sent') {
    return (
      <div className={className}>
        <div className="rounded-[var(--radius-lg)] border border-success/25 bg-white p-7 sm:p-9">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-success/10 text-success">
            <Check className="size-5" aria-hidden />
          </span>
          <h3 className="mt-5 font-display text-[clamp(1.6rem,1.3rem+1vw,2.2rem)] text-navy">Thank you — your enquiry is in.</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-graphite">
            A member of the team will reply within two working days. Keep your reference for any follow-up.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-bone px-4 py-2 font-sans text-[12px] tracking-[0.16em] text-navy uppercase">
            Reference <span className="text-brass">{reference}</span>
          </p>
          <div className="mt-7">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setValues({ ...empty, project: defaultProject })
                setStatus('idle')
                setReference('')
              }}
            >
              Send another enquiry
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className={className} noValidate>
      <div className={compact ? '' : 'rounded-[var(--radius-lg)] border border-line bg-white p-6 shadow-[var(--shadow-card)] sm:p-8'}>
        <p className="eyebrow text-brass">Enquiries</p>
        <h2 id={`${id}-heading`} className="mt-3 font-display text-[clamp(1.5rem,1.2rem+1vw,2.1rem)] text-navy">
          {heading}
        </h2>
        {intro && <p className="mt-3 text-[14px] leading-relaxed text-graphite">{intro}</p>}

        <div className="mt-7 grid gap-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" error={errors.name}>
              {(p) => (
                <Input {...p} name="name" autoComplete="name" value={values.name} onChange={set('name')} placeholder="Your name" required />
              )}
            </Field>
            <Field label="Phone" error={errors.phone}>
              {(p) => (
                <Input {...p} name="phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={set('phone')} placeholder="+880 1XXX XXXXXX" required />
              )}
            </Field>
          </div>

          <Field label="Email" error={errors.email}>
            {(p) => (
              <Input {...p} name="email" type="email" inputMode="email" autoComplete="email" value={values.email} onChange={set('email')} placeholder="you@example.com" required />
            )}
          </Field>

          <Field label="Interested project" error={errors.project} optional>
            {(p) => (
              <Select {...p} name="project" value={values.project} onChange={set('project')}>
                <option value="">Select a project or department</option>
                {ENQUIRY_INTERESTS.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </Select>
            )}
          </Field>

          <Field label="Message" error={errors.message} hint="Tell us what you are looking for — a home, a floor plate, a land partnership.">
            {(p) => (
              <Textarea {...p} name="message" value={values.message} onChange={set('message')} placeholder="I would like to know more about…" required />
            )}
          </Field>

          {/* Honeypot: hidden from people and assistive tech. */}
          <div className="hidden" aria-hidden>
            <label htmlFor={`${id}-company`}>Company</label>
            <input ref={honeypot} id={`${id}-company`} name="company" tabIndex={-1} autoComplete="off" />
          </div>

          {status === 'error' && message ? (
            <div id={`${id}-summary`} tabIndex={-1}>
              <FormMessage tone="error">{message}</FormMessage>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Button type="submit" variant="solid" loading={status === 'sending'} iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {status === 'sending' ? 'Sending' : 'Send enquiry'}
            </Button>
            <p className="max-w-xs text-[11px] leading-relaxed text-graphite/80">
              We use your details only to answer this enquiry. Prototype build: submissions are validated and acknowledged with a reference, but no CRM or
              mailbox is connected yet.
            </p>
          </div>
        </div>
      </div>
    </form>
  )
}
