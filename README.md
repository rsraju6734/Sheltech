# Sheltech — cinematic real estate concept

An independent redesign concept for a premium property developer. Deep architectural navy, white stone, reflective blue glass and warm brass light, with a 15-second **interactive construction sequence** as the homepage opening.

> This is not an official Sheltech website. Project names, dimensions, handover dates, awards and people are demonstration content. Nothing here has been supplied or verified by Sheltech (Pvt.) Ltd.

## Run it

```sh
bun install
bun run dev        # http://127.0.0.1:5301 (Vite + the Worker in workerd)
bun run build      # dist/client (assets) + dist/architecture_studio/index.js (Worker)
bun run typecheck
```

## The construction experience

The hero lives in `src/components/ConstructionHero.tsx` and plays a **real MP4 film**, not a CSS build-up or a slideshow.

- Files: `public/videos/construction-hero-1080.mp4` (desktop) and `construction-hero-720.mp4` (under 768px). Paths and duration are `HERO_VIDEO` in `src/content.ts`.
- `<video autoPlay muted loop playsInline preload="auto">`, `object-fit: cover` at 50% 46%, so portrait screens crop the sides rather than letterboxing.
- The empty-plot poster is painted first and the film fades in once it actually plays. The film's real duration drives the milestone panel; there is no scripted parts counter.
- A visible loading state, a real play/pause control, and **B** to replay. If autoplay is refused, the poster stays and the play control does the work.
- Reduced-motion visitors never load the video: they see the completed building still, with an explanation in the card.
- Missing or unreadable MP4: the completed-building still replaces the poster and the card says the film is not in this build. Nothing pretends to be footage.
- **No video file ships with this repository yet.** The exact shot prompts, loop rules and `ffmpeg` encode commands are in `docs/hero-video-production.md`; the older AI-video cost plan is `docs/higgsfield-production.md`. No credits have been spent.

## Structure

- `src/content.ts` — every project, image, milestone, award, media item and form interest. Start here.
- `src/pages/` — Home, Projects (filterable), Project detail, About, Sapphire Series, Landowner, Media, Career, Contact, 404.
- `src/components/` — hero, floating header + full-screen menu, project card, gallery lightbox, enquiry form, illustrative map, parallax, reveal.
- `src/worker/index.ts` — Hono Worker: validation-backed form endpoints, rate limiting, same-origin mutation guard, security headers and a production CSP.
- `src/shared/validation.ts` — one validation module used by both the forms and the Worker.

## Forms

`POST /api/enquiries`, `/api/applications`, `/api/subscribe` validate server-side and return a reference. There is **no database binding** in this build, so submissions are not persisted and no mailbox/CRM is connected. The UI says so. To keep enquiries:

1. Create a D1 database (`sites_add_storage`, binding `DB`).
2. Insert into a table with prepared statements from the Worker route.
3. Add server-side admin auth before exposing any read endpoint, and log admin activity.

## Security notes

Implemented in the Worker: JSON-only mutations, same-origin/`Sec-Fetch-Site` checks, 16 KB body cap, per-IP rate limits, `no-store` on API responses, `nosniff`, `X-Frame-Options: DENY`, strict referrer policy, permissions policy, HSTS and CSP in production, generic 500s, and no secrets in client code.

Not applicable/not implemented because this build has no accounts, database or admin surface: row-level security, admin authorization, webhook signatures, file uploads, private buckets, session management. The front end never claims otherwise.

## Deployment

`deploy.json` points at the Worker module and `dist/client`. Publish through Freebuff Sites once the owner approves a deployment.
