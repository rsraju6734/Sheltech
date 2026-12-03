import { ArrowUpRight } from 'lucide-react'

import { ButtonLink } from '../components/Button'
import { Parallax } from '../components/Parallax'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ABOUT, IMAGES, SITE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function About() {
  useDocumentTitle('About us')

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-16 text-bone md:pt-36 md:pb-24">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <div>
            <p className="eyebrow text-brass-soft">Corporate information</p>
            <h1 className="mt-5 max-w-3xl font-display text-[clamp(2.6rem,1.7rem+4.2vw,5.6rem)] text-bone">
              A developer that draws before it sells.
            </h1>
          </div>
          <div className="max-w-md">
            <p className="text-[15px] leading-relaxed text-bone/65">{ABOUT.intro}</p>
            <dl className="mt-8 grid grid-cols-2 gap-4 border-t border-white/12 pt-6">
              {[
                ['Founded', String(SITE.founded)],
                ['Head office', 'Gulshan, Dhaka'],
                ['Team', 'Design + construction in-house'],
                ['Focus', 'Commercial, residential, mixed use'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] tracking-[0.16em] text-bone/40 uppercase">{k}</dt>
                  <dd className="mt-1 text-[13px] text-bone/80">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <section className="bg-bone py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <Reveal>
            <div className="space-y-5">
              {ABOUT.body.map((p) => (
                <p key={p.slice(0, 24)} className="text-[15px] leading-[1.8] text-graphite md:text-base">
                  {p}
                </p>
              ))}
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-8 sm:grid-cols-4">
              {ABOUT.stats.map((s) => (
                <div key={s.label}>
                  <p className="font-figure text-[1.9rem] text-navy">{s.value}</p>
                  <p className="mt-2 text-[10px] leading-tight tracking-[0.14em] text-graphite uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.12} className="grid grid-cols-2 gap-4">
            <Photo src={IMAGES.studio.src} alt={IMAGES.studio.alt} className="aspect-[3/4] w-full rounded-[var(--radius-md)]" />
            <div className="flex flex-col gap-4 pt-10">
              <Photo src={IMAGES.workshop.src} alt={IMAGES.workshop.alt} className="aspect-square w-full rounded-[var(--radius-md)]" />
              <div className="rounded-[var(--radius-md)] border border-line bg-white p-5">
                <p className="eyebrow text-brass">Our belief</p>
                <p className="mt-3 text-[14px] leading-relaxed text-navy">
                  A building is judged twice: on the day it opens, and on the day it is twenty years old.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="values">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="How we work" title={<span id="values">Four things we do not compromise.</span>} />
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] bg-line sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} className="bg-white p-6 md:p-7">
                <span className="font-figure text-[12px] tracking-[0.2em] text-brass">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-[1.35rem] text-navy">{v.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-graphite">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-16 md:py-24" aria-labelledby="history">
        <div className="container-page grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Company history" title={<span id="history">Since 1988.</span>} intro="Six moments that shaped how we build." />
          </Reveal>
          <ol className="relative border-l border-line pl-6 md:pl-10">
            {ABOUT.history.map((h, i) => (
              <Reveal as="li" key={h.year} delay={i * 0.05} className="relative pb-9 last:pb-0">
                <span aria-hidden className="absolute top-1.5 -left-[29px] size-2.5 rounded-full border-2 border-brass bg-bone md:-left-[45px]" />
                <span className="font-figure text-[13px] tracking-[0.16em] text-brass">{h.year}</span>
                <h3 className="mt-2 font-display text-[1.5rem] text-navy">{h.title}</h3>
                <p className="mt-1.5 max-w-xl text-[14px] leading-relaxed text-graphite">{h.body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <Parallax src={IMAGES.cantilever.src} alt={IMAGES.cantilever.alt} className="h-[46svh] min-h-[320px] w-full" strength={14} caption="Structure study · cantilevered slab" />

      <section className="bg-white py-16 md:py-24" aria-labelledby="leadership">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Leadership" title={<span id="leadership">The people accountable for the work.</span>} />
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] bg-line sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT.leadership.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.05} className="bg-white p-6">
                <span aria-hidden className="flex size-12 items-center justify-center rounded-full border border-line bg-bone font-display text-sm tracking-[0.08em] text-navy">
                  {p.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </span>
                <h3 className="mt-5 font-display text-[1.3rem] text-navy">{p.name}</h3>
                <p className="mt-1 text-[11px] tracking-[0.14em] text-brass uppercase">{p.role}</p>
                <p className="mt-3 text-[13px] leading-relaxed text-graphite">{p.note}</p>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[11px] leading-relaxed text-graphite/70">
            Leadership names and biographies are demonstration content for this concept build.
          </p>
        </div>
      </section>

      <section className="on-dark bg-navy-deep py-16 md:py-24" aria-labelledby="awards">
        <div className="container-page grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
          <Reveal>
            <SectionHeading tone="dark" eyebrow="Awards & accolades" title={<span id="awards">Recognition.</span>} intro="Concept entries listed for this design exercise; they are not verified awards." />
          </Reveal>
          <ul className="divide-y divide-white/10 border-y border-white/10">
            {ABOUT.awards.map((a, i) => (
              <Reveal as="li" key={a.title} delay={i * 0.05} className="grid gap-2 py-6 sm:grid-cols-[5rem_1fr] sm:gap-8">
                <span className="font-figure text-[13px] tracking-[0.16em] text-brass-soft">{a.year}</span>
                <div>
                  <h3 className="font-display text-[1.35rem] text-bone">{a.title}</h3>
                  <p className="mt-1 text-[13px] text-bone/55">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bone py-16 md:py-20">
        <div className="container-page flex flex-col gap-8 rounded-[var(--radius-lg)] border border-line bg-white p-8 md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-xl">
            <p className="eyebrow text-brass">Work with us</p>
            <h2 className="mt-3 font-display text-[clamp(1.8rem,1.4rem+1.8vw,2.8rem)] text-navy">Bring us a site, a brief or a career.</h2>
            <p className="mt-3 text-[14px] leading-relaxed text-graphite">{SITE.conceptNotice}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink to="/contact" variant="solid" size="md" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
              Contact
            </ButtonLink>
            <ButtonLink to="/career" variant="outline" size="md">
              Careers
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  )
}
