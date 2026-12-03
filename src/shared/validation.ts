// Validation shared by the forms (instant feedback) and the Worker (the
// authority). Each validator returns a map of field -> message; empty = valid.
import { ENQUIRY_INTERESTS, ROLES } from '../content'

export type FieldErrors = Record<string, string>

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE = /^[+()\d\s-]{7,20}$/
const URL_RE = /^https?:\/\/[^\s.]+\.[^\s]{2,}$/i

/** Trim, drop control characters, collapse runs of whitespace, cap length. */
export function clean(value: unknown, max = 2000): string {
  if (typeof value !== 'string') return ''
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max)
}

const oneOf = (v: unknown, list: readonly string[]) => list.includes(clean(v, 120))

export type EnquiryInput = {
  name: string
  phone: string
  email: string
  project: string
  message: string
}

export function validateEnquiry(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  const name = clean(input.name, 120)
  const phone = clean(input.phone, 24)
  const email = clean(input.email, 160)
  const project = clean(input.project, 120)
  const message = clean(input.message, 2000)

  if (name.length < 2) errors.name = 'Enter your full name.'
  else if (!/^[\p{L}\p{M}.'’\- ]+$/u.test(name)) errors.name = 'Use letters, spaces, hyphens and apostrophes only.'

  if (!PHONE.test(phone)) errors.phone = 'Enter a phone number with 7–20 digits.'
  else if (phone.replace(/\D/g, '').length < 7) errors.phone = 'Enter a phone number with 7–20 digits.'

  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.'

  if (project && !oneOf(project, ENQUIRY_INTERESTS)) errors.project = 'Choose one of the listed projects.'

  if (message.length < 10) errors.message = 'Tell us a little more (at least 10 characters).'

  return errors
}

export type ApplicationInput = {
  role: string
  name: string
  email: string
  phone: string
  portfolio: string
  note: string
}

export function validateApplication(input: Record<string, unknown>): FieldErrors {
  const errors: FieldErrors = {}
  if (!ROLES.some((r) => r.slug === clean(input.role, 80))) errors.role = 'Choose a role.'

  const name = clean(input.name, 120)
  const email = clean(input.email, 160)
  const phone = clean(input.phone, 24)
  if (name.length < 2) errors.name = 'Enter your full name.'
  if (!EMAIL.test(email)) errors.email = 'Enter a valid email address.'
  if (!PHONE.test(phone)) errors.phone = 'Enter a phone number with 7–20 digits.'

  if (!URL_RE.test(clean(input.portfolio, 300))) errors.portfolio = 'Enter a link starting with https://.'

  const note = clean(input.note, 2000)
  if (note.length < 20) errors.note = 'Write a short note (at least 20 characters).'

  return errors
}

export function validateSubscribe(input: Record<string, unknown>): FieldErrors {
  return EMAIL.test(clean(input.email, 160)) ? {} : { email: 'Enter a valid email address.' }
}
