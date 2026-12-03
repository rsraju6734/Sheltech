import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'

import { ButtonLink } from '../components/Button'
import { Lightbox } from '../components/Lightbox'
import { Photo } from '../components/Photo'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { IMAGES, PROJECTS, SAPPHIRE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Sapphire() {
  useDocumentTitle('Sapphire Series')
  const [index, setIndex] = useState<number | null>(null)
  const series = PROJECTS.filter((p) => p.series)
  const gallery = [
    { key: 'sapphire' as const, label: 'Facade at night' },
    { key: 'lobby' as const, label: 'Entrance lobby' },
    { key: 'pavilion' as const, label: 'Garden pavilion' },
    { key: 'residential' as const, label: 'Podium and pool' },
  ]

  return (
    <>
      <header className="on-dark relative flex min-h-[86svh] items-end overflow-hidden bg-navy-deep text-bone">
        <div className="absolute inset-0" aria-hidden>
          <img src={IMAGES.sapphire.src} alt="" className="size-full scale-105 object-cover" fetchPriority="high" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/70 to-navy-deep/30" />
          <div className="absolute inset-0 opacity-[0.08] blueprint-grid" />
        </div>

        <div className="container-page relative w-full pt-32 pb-14 md:pb-20">
          <p className="eyebrow flex items-center gap-3 text-brass-soft">
            <span aria-hidden className="h-px w-10 bg-brass-soft/60" />
            {SAPPHIRE.eyebrow}
          </p>
          <h1 className="mt-6 max-w-4xl font-display text-[clamp(2.8rem,1.8rem+5.2vw,7rem)] text-bone">
            Fewer homes.
            <br />
            More room to live.
          </h1>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
            <p className="max-w-xl text-[15px] leading-relaxed text-bone/65 md:text-base">{SAPPHIRE.intro}</p>
            <dl className="grid grid-cols-4 gap-3 border-t border-white/15 pt-5">
              {SAPPHIRE.facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-figure text-[clamp(1.3rem,1rem+1vw,2rem)] text-bone">{f.value}</span>
                    <span className="mt-1 block text-[9px] leading-tight tracking-[0.14em] text-bone/45 uppercase">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </header>

      <section className="bg-bone py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-20">
          <Reveal>
            <div className="grid grid-cols-2 gap-4">
              <Photo src={IMAGES.lobby.src} alt={IMAGES.lobby.alt} className="col-span-2 aspect-[16/10] w-full rounded-[var(--radius-md)]" />
              <Photo src={IMAGES.pavilion.src} alt={IMAGES.pavilion.alt} className="aspect-square w-full rounded-[var(--radius-md)]" />
              <div className="flex flex-col justify-between rounded-[var(--radius-md)] bg-navy p-5 text-bone">
                <p className="eyebrow text-brass-soft">Sapphire standard</p>
                <p className="font-display text-[1.5rem] leading-tight">
                  Two residences.
                  <br />
                  One lift lobby.
                  <br />
                  No corridor.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="eyebrow text-brass">The brief</p>
            <h2 className="mt-4 font-display text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] text-navy">
              Privacy is a planning decision, not an upgrade.
            </h2>
            <p className="mt-6 text-[15px] leading-[1.8] text-graphite">
              Most apartment buildings sell a view and deliver a corridor. The Sapphire Series is planned the other way round: two homes per floor, each one
              a corner, each with its own lift lobby. That single decision changes the plan, the facade and the way the building feels at 8am.
            </p>
            <div className="mt-8 divide-y divide-line border-y border-line">
              {[
                ['Residences per floor', 'Two'],
                ['Lift lobbies', 'Private, per residence'],
                ['Glazing', 'Full height, bronze solar screen'],
                ['Lobby material', 'Honed travertine and navy stone'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-6 py-3.5">
                  <span className="text-[11px] tracking-[0.12em] text-graphite uppercase">{k}</span>
                  <span className="text-right text-[14px] text-navy">{v}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24" aria-labelledby="pillars">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow text-brass">Four principles</p>
            <h2 id="pillars" className="mt-4 max-w-3xl font-display text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] text-navy">
              What the series guarantees.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[var(--radius-md)] bg-line sm:grid-cols-2 lg:grid-cols-4">
            {SAPPHIRE.pillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.05} className="bg-white p-6 md:p-7">
                <span className="font-figure text-[12px] tracking-[0.2em] text-brass">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 font-display text-[1.3rem] leading-tight text-navy">{p.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-graphite">{p.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-16 md:py-24" aria-labelledby="series-projects">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-brass">In the series</p>
                <h2 id="series-projects" className="mt-4 font-display text-[clamp(2rem,1.4rem+2.6vw,3.6rem)] text-navy">
                  Two addresses. {series.reduce((n, p) => n + p.units, 0)} homes.
                </h2>
              </div>
              <ButtonLink to="/contact" variant="outline" size="md" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                Register interest
              </ButtonLink>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-2">
            {series.map((p) => (
              <Reveal key={p.slug} className="relative">
                <ProjectCard project={p} size="lg" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="on-dark bg-navy-deep py-16 md:py-24" aria-labelledby="series-gallery">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow text-brass-soft">Materials & light</p>
                <h2 id="series-gallery" className="mt-4 font-display text-[clamp(2rem,1.4rem+2.6vw,3.4rem)] text-bone">
                  Seen at night, the palette changes.
                </h2>
              </div>
              <p className="max-w-xs text-[13px] leading-relaxed text-bone/50">Four frames from the series. Select to open the viewer.</p>
            </div>
          </Reveal>

          <div className="mt-9 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {gallery.map((g, i) => (
              <Reveal key={g.key} delay={i * 0.05}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-[var(--radius-sm)] focus-visible:outline-offset-4"
                  aria-label={`Open image: ${g.label}`}
                >
                  <Photo
                    src={IMAGES[g.key].src}
                    alt={IMAGES[g.key].alt}
                    className="aspect-[3/4] w-full"
                    imgClassName="transition-transform duration-[900ms] ease-[var(--ease-cine)] group-hover:scale-[1.05]"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-deep/90 to-transparent p-3 pt-8 text-left text-[10px] tracking-[0.14em] text-bone uppercase">
                    {g.label}
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Lightbox
        images={gallery.map((g) => IMAGES[g.key])}
        index={index}
        onIndex={setIndex}
        onClose={() => setIndex(null)}
        title="Sapphire Series"
      />
    </>
  )
}
