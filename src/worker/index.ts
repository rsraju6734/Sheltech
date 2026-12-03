import { Hono } from 'hono'

import { PROJECTS } from '../content'
import { validateApplication, validateEnquiry, validateSubscribe, type FieldErrors } from '../shared/validation'

// The Worker in front of the static site.
//
// Security posture implemented here (not merely claimed):
//  - every API response carries hardening headers, and production HTML gets a CSP
//  - mutations require a same-origin browser request and a JSON content type,
//    which blocks simple cross-site form POSTs (CSRF)
//  - request bodies are size-limited and validated server-side
//  - POST routes are rate limited per client IP
//  - unexpected exceptions return a generic message, never a stack trace
//
// There is no database binding in this build, so validated enquiries are not
// persisted; they are acknowledged with a reference. See README for the path to
// D1 + admin authorization.
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

const MAX_BODY = 16 * 1024

const reference = (prefix: string) => `${prefix}-${Date.now().toString(36).toUpperCase().slice(-5)}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`

/** Small in-memory fixed-window limiter (per isolate). */
const buckets = new Map<string, { count: number; reset: number }>()
function limited(key: string, max: number, windowMs: number) {
  const now = Date.now()
  const bucket = buckets.get(key)
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs })
    return false
  }
  bucket.count += 1
  return bucket.count > max
}

function clientIp(req: Request) {
  return req.headers.get('cf-connecting-ip') ?? req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local'
}

/** Reject cross-site mutations and non-JSON bodies. */
function mutationGuard(req: Request) {
  const site = req.headers.get('sec-fetch-site')
  if (site && site !== 'same-origin' && site !== 'same-site' && site !== 'none') {
    return Response.json({ error: 'Cross-site requests are not allowed.' }, { status: 403 })
  }
  const origin = req.headers.get('origin')
  if (origin) {
    const host = req.headers.get('host')
    try {
      if (!host || new URL(origin).host !== host) {
        return Response.json({ error: 'Origin not allowed.' }, { status: 403 })
      }
    } catch {
      return Response.json({ error: 'Origin not allowed.' }, { status: 403 })
    }
  }
  const type = req.headers.get('content-type') ?? ''
  if (!type.toLowerCase().includes('application/json')) {
    return Response.json({ error: 'Send a JSON object.' }, { status: 415 })
  }
  const length = Number(req.headers.get('content-length') ?? 0)
  if (length > MAX_BODY) return Response.json({ error: 'That request is too large.' }, { status: 413 })
  return null
}

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  const text = await req.text()
  if (text.length > MAX_BODY) return null
  try {
    const body = JSON.parse(text)
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'Please check the highlighted fields.', fieldErrors }, { status: 422 })

app.use('*', async (c, next) => {
  await next()
  // Asset responses from the ASSETS binding have immutable headers, so build a
  // copy with the hardening headers instead of mutating the original.
  const original = c.res
  const h = new Headers(original.headers)
  h.set('X-Content-Type-Options', 'nosniff')
  h.set('X-Frame-Options', 'DENY')
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()')
  h.set('Cross-Origin-Opener-Policy', 'same-origin')
  h.set('X-Permitted-Cross-Domain-Policies', 'none')
  if (c.req.path.startsWith('/api/')) h.set('Cache-Control', 'no-store')

  const url = new URL(c.req.url)
  const local = url.hostname === 'localhost' || url.hostname === '127.0.0.1'
  if (!local) {
    h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains')
    if ((h.get('Content-Type') ?? '').includes('text/html')) {
      h.set(
        'Content-Security-Policy',
        [
          "default-src 'self'",
          "base-uri 'self'",
          "object-src 'none'" ,
          "frame-ancestors 'none'",
          "img-src 'self' data: blob:",
          "media-src 'self' blob:",
          "font-src 'self' https://fonts.gstatic.com data:",
          "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
          "script-src 'self'",
          "connect-src 'self'",
          "form-action 'self'",
          'upgrade-insecure-requests',
        ].join('; '),
      )
    }
  }

  const body = original.status === 204 || original.status === 304 || c.req.method === 'HEAD' ? null : original.body
  c.res = new Response(body, { status: original.status, statusText: original.statusText, headers: h })
})

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/projects', (c) =>
  c.json({
    projects: PROJECTS.map(({ slug, name, division, type, status, areaName, city, year, storeys, progress }) => ({
      slug,
      name,
      division,
      type,
      status,
      areaName,
      city,
      year,
      storeys,
      progress,
    })),
  }),
)

// Contact, project and landowner enquiries.
app.post('/api/enquiries', async (c) => {
  if (limited(`enq:${clientIp(c.req.raw)}`, 6, 10 * 60_000)) {
    return c.json({ error: 'Too many enquiries from this connection. Try again in a few minutes.' }, 429)
  }
  const guard = mutationGuard(c.req.raw)
  if (guard) return guard
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'Send a valid JSON object.' }, 400)
  const errors = validateEnquiry(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('ENQ') }, 201)
})

// Job applications from /career.
app.post('/api/applications', async (c) => {
  if (limited(`app:${clientIp(c.req.raw)}`, 4, 10 * 60_000)) {
    return c.json({ error: 'Too many applications from this connection. Try again later.' }, 429)
  }
  const guard = mutationGuard(c.req.raw)
  if (guard) return guard
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'Send a valid JSON object.' }, 400)
  const errors = validateApplication(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('APP') }, 201)
})

app.post('/api/subscribe', async (c) => {
  if (limited(`sub:${clientIp(c.req.raw)}`, 5, 10 * 60_000)) {
    return c.json({ error: 'Too many sign-ups from this connection.' }, 429)
  }
  const guard = mutationGuard(c.req.raw)
  if (guard) return guard
  const body = await readBody(c.req.raw)
  if (!body) return c.json({ error: 'Send a valid JSON object.' }, 400)
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

app.onError((err, c) => {
  console.error('worker error', err instanceof Error ? err.message : err)
  return c.json({ error: 'Something went wrong. Please try again.' }, 500)
})

export default app
