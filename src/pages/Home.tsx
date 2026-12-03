import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import { ConstructionHero } from '../components/ConstructionHero'
import { LocationExplorer } from '../components/LocationExplorer'
import { Parallax } from '../components/Parallax'
import { Photo } from '../components/Photo'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { ButtonLink } from '../components/Button'
import { ABOUT, FEATURED, HERO, IMAGES, MEDIA, MILESTONES, PROJECTS, SAPPHIRE } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function Home() {
  useDocumentTitle()
  const media = MEDIA.filter((m) => ['News', 'Event', 'Gallery'].includes(m.kind)).slice(0, 3)

  return (
    <>
      <ConstructionHero />

      {/* Positioning statement */}
      <section className="bg-bone" aria-labelledby="statement">
        <div className="container-page grid gap-12 py-20 md:py-28 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-brass">
              <span aria-hidden className="h-px w-8 bg-brass/60" />
              The developer
            </p>
            <h2 id="statement" className="mt-6 max-w-2xl font-display text-[clamp(2.1rem,1.4rem+3vw,4.2rem)] text-navy">
              We build the kind of building a city keeps.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-end gap-6">
            <p className="max-w-lg text-[15px] leading-relaxed text-graphite md:text-base">{ABOUT.intro}</p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link to="/about" className="link-underline inline-flex h-10 items-center gap-2 text-[12px] tracking-[0.14em] text-navy uppercase">
                Our approach <ArrowRight className="size-3.5" aria-hidden />
              </Link>
              <Link to="/projects" className="link-underline inline-flex h-10 items-center gap-2 text-[12px] tracking-[0.14em] text-graphite uppercase hover:text-navy">
                See all projects <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="container-page">
          <Reveal className="grid grid-cols-2 gap-y-8 border-y border-line py-8 md:grid-cols-4">
            {ABOUT.stats.map((s) => (
              <div key={s.label} className="border-l border-line px-5 first:border-l-0 first:pl-0 md:px-8">
                <p className="font-figure text-[clamp(1.9rem,1.4rem+1.6vw,2.9rem)] text-navy">{s.value}</p>
                <p className="mt-2 text-[11px] tracking-[0.14em] text-graphite uppercase">{s.label}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Featured projects */}
      <section className="bg-bone pb-20 md:pb-28" aria-labelledby="featured">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Selected projects"
              title={<span id="featured">Three buildings, three ways of meeting the street.</span>}
              intro="A completed corner landmark, a Sapphire Series address under construction and a fluted tower in Tejgaon. All project information in this concept is demonstration content."
              action={
                <ButtonLink to="/projects" variant="outline" size="md" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                  All {PROJECTS.length} projects
                </ButtonLink>
              }
            />
          </Reveal>
          <div className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08} className="relative">
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Full-bleed facade with a quiet statement */}
      <section className="relative" aria-label="Architectural detail">
        <Parallax
          src={IMAGES.facade.src}
          alt={IMAGES.facade.alt}
          className="h-[62svh] min-h-[380px] w-full md:h-[78svh]"
          strength={18}
          caption="Meridian Square · blue glass behind white stone"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-navy-deep/10 to-transparent" />
        <div className="container-page absolute inset-x-0 bottom-0 pb-10 md:pb-16">
          <Reveal className="max-w-2xl">
            <p className="eyebrow text-brass-soft">Material</p>
            <p className="mt-4 font-display text-[clamp(1.7rem,1.2rem+2.2vw,3.2rem)] text-white">
              White stone shades the glass. The glass gives the stone its depth.
            </p>
          </Reveal>
        </div>
      </section>

      {/* How a building happens */}
      <section className="bg-white py-20 md:py-28" aria-labelledby="method">
        <div className="container-page">
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <Reveal>
              <SectionHeading
                eyebrow="The method"
                title={<span id="method">From foundation to landmark.</span>}
                intro="The same six stages drive the construction sequence on this page — and every project we build."
              />
              <div className="mt-8 hidden lg:block">
                <Link
                  to="/projects/meridian-square"
                  className="group inline-flex items-center gap-4 rounded-full border border-navy/20 py-2 pr-5 pl-2 text-[12px] tracking-[0.14em] text-navy uppercase transition-colors hover:border-navy hover:bg-navy hover:text-bone"
                >
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-navy text-bone transition-colors group-hover:bg-brass group-hover:text-navy-deep">
                    <ArrowUpRight className="size-4" aria-hidden />
                  </span>
                  Walk through Meridian Square
                </Link>
              </div>
            </Reveal>

            <ol className="grid gap-px overflow-hidden rounded-[var(--radius-md)] bg-line sm:grid-cols-2">
              {MILESTONES.map((m, i) => (
                <Reveal as="li" key={m.id} delay={i * 0.04} className="group bg-white p-6 transition-colors hover:bg-bone md:p-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-figure text-[13px] tracking-widest text-brass">{m.id}</span>
                    <span className="text-[10px] tracking-[0.16em] text-graphite/60 uppercase">{m.time}</span>
                  </div>
                  <h3 className="mt-4 font-display text-[1.35rem] text-navy">{m.title}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-graphite">{m.detail}</p>
                  <span aria-hidden className="mt-5 block h-px w-8 bg-brass/50 transition-all duration-500 group-hover:w-16" />
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Sapphire Series */}
      <section className="on-dark relative overflow-hidden bg-navy text-bone" aria-labelledby="sapphire">
        <div className="absolute inset-0 opacity-[0.08] blueprint-grid" aria-hidden />
        <div className="container-page relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-brass-soft">
              <span aria-hidden className="h-px w-8 bg-brass-soft/50" />
              {SAPPHIRE.eyebrow}
            </p>
            <h2 id="sapphire" className="mt-6 font-display text-[clamp(2.2rem,1.4rem+3.2vw,4.4rem)] text-bone">
              {SAPPHIRE.title}
            </h2>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-bone/65">{SAPPHIRE.intro}</p>

            <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-white/12 pt-8 sm:grid-cols-4">
              {SAPPHIRE.facts.map((f) => (
                <div key={f.label}>
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="block font-figure text-2xl text-bone">{f.value}</span>
                    <span className="mt-1 block text-[10px] leading-tight tracking-[0.14em] text-bone/45 uppercase">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-10">
              <ButtonLink to="/sapphire" variant="light" size="md" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                Enter the Sapphire Series
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="relative">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[var(--radius-md)] sm:aspect-[5/4] lg:aspect-[4/5]">
              <Photo src={IMAGES.sapphire.src} alt={IMAGES.sapphire.alt} className="size-full" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/60 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 rounded-[var(--radius-sm)] border border-white/20 bg-navy-deep/50 px-4 py-3 backdrop-blur">
                <p className="text-[10px] tracking-[0.18em] text-brass-soft uppercase">Sapphire Residences</p>
                <p className="mt-1 text-[12px] text-bone/65">Banani · 22 floors · 44 homes</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Locations */}
      <section className="bg-bone py-20 md:py-28" aria-labelledby="locations">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Explore by location"
              title={<span id="locations">Six addresses across Dhaka.</span>}
              intro="Select a marker to see the project, its status and its anticipated handover."
              action={
                <ButtonLink to="/projects" variant="outline" size="md">
                  Filter all projects
                </ButtonLink>
              }
            />
          </Reveal>
          <Reveal delay={0.08} className="mt-12">
            <LocationExplorer projects={PROJECTS} />
          </Reveal>
        </div>
      </section>

      {/* Media */}
      <section className="bg-white py-20 md:py-24" aria-labelledby="media">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Media center"
              title={<span id="media">From the studio and the site.</span>}
              action={
                <ButtonLink to="/media" variant="outline" size="md" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                  Media center
                </ButtonLink>
              }
            />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {media.map((m, i) => (
              <Reveal key={m.slug} delay={i * 0.08}>
                <Link to="/media" className="group block">
                  <div className="relative overflow-hidden rounded-[var(--radius-md)]">
                    <Photo
                      src={IMAGES[m.image].src}
                      alt={IMAGES[m.image].alt}
                      className="aspect-[4/3] w-full"
                      imgClassName="transition-transform duration-[1000ms] ease-[var(--ease-cine)] group-hover:scale-[1.05]"
                    />
                    <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-navy-deep/50 px-3 py-1 text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur">
                      {m.kind}
                    </span>
                  </div>
                  <p className="mt-4 text-[11px] tracking-[0.14em] text-graphite/70 uppercase">
                    {new Date(m.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} · {m.place}
                  </p>
                  <h3 className="mt-2 font-display text-[1.4rem] leading-tight text-navy group-hover:text-brass">{m.title}</h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-graphite">{m.excerpt}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Landowner + contact */}
      <section className="on-dark relative overflow-hidden bg-navy-deep" aria-labelledby="cta">
        <div className="absolute inset-0 opacity-20" aria-hidden>
          <img src={IMAGES.building.src} alt="" className="size-full object-cover" loading="lazy" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/92 to-navy-deep/55" aria-hidden />
        <div className="container-page relative grid gap-10 py-16 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <Reveal>
            <p className="eyebrow text-brass-soft">Landowner partnerships & enquiries</p>
            <h2 id="cta" className="mt-5 max-w-2xl font-display text-[clamp(2.2rem,1.4rem+3vw,4.2rem)] text-bone">
              Have the land? We will build the landmark.
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-bone/60">
              Joint-venture development with registered terms, an open construction account and a building you can inspect before you commit.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <ButtonLink to="/landowner" variant="light" size="lg">
              Landowner enquiry
            </ButtonLink>
            <ButtonLink to="/contact" variant="outline-light" size="lg">
              Talk to us
            </ButtonLink>
          </Reveal>
        </div>
        <div className="container-page relative flex flex-col gap-2 border-t border-white/10 py-5 text-[11px] tracking-[0.1em] text-bone/35 uppercase sm:flex-row sm:items-center sm:justify-between">
          <span>{HERO.label} · Meridian Square · Gulshan Avenue</span>
          <span>Concept build · 2026</span>
        </div>
      </section>
    </>
  )
}

