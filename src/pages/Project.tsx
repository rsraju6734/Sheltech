import { ArrowLeft, ArrowUpRight, Expand } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router'

import { ButtonLink } from '../components/Button'
import { EnquiryForm } from '../components/EnquiryForm'
import { Lightbox } from '../components/Lightbox'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { IMAGES, PROJECTS } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function ProjectPage() {
  const { slug } = useParams()
  const project = PROJECTS.find((p) => p.slug === slug)
  const [index, setIndex] = useState<number | null>(null)
  useDocumentTitle(project?.name ?? 'Project not found')

  if (!project) {
    return (
      <section className="container-page flex min-h-[70svh] flex-col justify-center bg-bone pt-28">
        <p className="eyebrow text-brass">404</p>
        <h1 className="mt-4 font-display text-[clamp(2.4rem,1.6rem+3vw,4.4rem)] text-navy">That project is not in the portfolio.</h1>
        <p className="mt-4 max-w-md text-[15px] text-graphite">The address may have changed. Browse the full portfolio instead.</p>
        <div className="mt-8">
          <ButtonLink to="/projects" variant="solid" size="md">
            All projects
          </ButtonLink>
        </div>
      </section>
    )
  }

  const cover = IMAGES[project.cover]
  const gallery = project.gallery.map((key) => IMAGES[key])
  const position = PROJECTS.findIndex((p) => p.slug === project.slug)
  const next = PROJECTS[(position + 1) % PROJECTS.length]

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-0 text-bone md:pt-36">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative">
          <Link to="/projects" className="inline-flex items-center gap-2 text-[11px] tracking-[0.14em] text-bone/50 uppercase transition-colors hover:text-bone">
            <ArrowLeft className="size-3.5" aria-hidden /> All projects
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-brass/40 bg-brass/10 px-3 py-1.5 text-[10px] tracking-[0.16em] text-brass-soft uppercase">
              {project.status}
            </span>
            <span className="text-[10px] tracking-[0.16em] text-bone/45 uppercase">
              {project.division} <span className="mx-2 text-bone/20">/</span> {project.type}
            </span>
          </div>

          <div className="mt-6 grid gap-8 pb-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:pb-14">
            <div>
              <h1 className="font-display text-[clamp(2.6rem,1.7rem+4.8vw,6.4rem)] text-bone">{project.name}</h1>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-bone/60 md:text-base">{project.summary}</p>
            </div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/12 pt-5 lg:border-t-0 lg:pt-0">
              {[
                ['Location', `${project.areaName}, ${project.city}`],
                ['Storeys', `${project.storeys} floors`],
                ['Homes / units', String(project.units)],
                ['Handover', project.handover],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-[10px] tracking-[0.16em] text-bone/40 uppercase">{label}</dt>
                  <dd className="mt-1 text-[13px] leading-snug text-bone/85">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="container-page relative">
          <div className="relative -mb-1 overflow-hidden rounded-t-[var(--radius-lg)]">
            <Photo src={cover.src} alt={cover.alt} priority className="aspect-[16/10] w-full md:aspect-[21/9]" />
            <button
              type="button"
              onClick={() => setIndex(0)}
              aria-label="Open the architectural gallery"
              className="absolute right-4 bottom-4 inline-flex h-10 items-center gap-2 rounded-full border border-white/30 bg-navy-deep/50 px-4 text-[10px] tracking-[0.16em] text-white uppercase backdrop-blur transition-colors hover:bg-white hover:text-navy"
            >
              <Expand className="size-3.5" aria-hidden /> {gallery.length} images
            </button>
          </div>
        </div>
      </header>

      {/* Progress + facts */}
      <section className="border-b border-line bg-bone" aria-label="Project facts">
        <div className="container-page flex flex-col gap-5 py-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-4">
            <span className="text-[10px] tracking-[0.16em] text-graphite uppercase">Construction</span>
            <div className="h-1 max-w-md flex-1 overflow-hidden rounded-full bg-stone">
              <div className="h-full rounded-full bg-brass" style={{ width: `${project.progress}%` }} />
            </div>
            <span className="font-figure text-lg text-navy tabular-nums">{project.progress}%</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-2 text-[11px] tracking-[0.12em] text-graphite uppercase">
            <span>Plot {project.plot}</span>
            <span>{project.sizes[0]}</span>
            <span>{project.bedrooms}</span>
          </div>
        </div>
      </section>

      {/* Overview + enquiry */}
      <section className="bg-bone py-16 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[1.35fr_0.85fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow text-brass">Project overview</p>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,1.4rem+2vw,3.1rem)] text-navy">
                {project.division === 'Commercial' ? 'A working building, drawn to be lived in.' : 'Room to live, planned with restraint.'}
              </h2>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-graphite">{project.description}</p>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="eyebrow text-navy">Specifications</h3>
              <dl className="mt-4 divide-y divide-line border-y border-line">
                {project.specs.map((s) => (
                  <div key={s.label} className="grid gap-1 py-4 sm:grid-cols-[0.8fr_1.2fr] sm:gap-6">
                    <dt className="text-[12px] tracking-[0.08em] text-graphite uppercase">{s.label}</dt>
                    <dd className="text-[14px] text-navy">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="mt-12">
              <h3 className="eyebrow text-navy">Features</h3>
              <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {project.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[14px] leading-snug text-graphite">
                    <span aria-hidden className="mt-2 h-px w-4 shrink-0 bg-brass" />
                    {f}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-12 grid gap-6 rounded-[var(--radius-md)] border border-line bg-white p-6 sm:grid-cols-2">
              <div>
                <h3 className="eyebrow text-navy">Apartment sizes</h3>
                <ul className="mt-4 space-y-2">
                  {project.sizes.map((s) => (
                    <li key={s} className="flex items-baseline justify-between gap-4 border-b border-line pb-2 text-[14px] text-navy last:border-0">
                      {s}
                      <span className="text-[10px] tracking-[0.14em] text-graphite uppercase">Demo</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="eyebrow text-navy">Layout & handover</h3>
                <dl className="mt-4 space-y-3 text-[14px]">
                  <div>
                    <dt className="text-[10px] tracking-[0.14em] text-graphite uppercase">Bedrooms</dt>
                    <dd className="text-navy">{project.bedrooms}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] tracking-[0.14em] text-graphite uppercase">Anticipated handover</dt>
                    <dd className="text-navy">{project.handover}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] tracking-[0.14em] text-graphite uppercase">Address</dt>
                    <dd className="text-navy">{project.address}</dd>
                  </div>
                </dl>
              </div>
            </Reveal>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal delay={0.1}>
              <EnquiryForm
                defaultProject={project.name}
                compact
                heading={`Enquire about ${project.name}`}
                intro="Ask for the current availability, a drawing set or a site visit. We reply within two working days."
              />
              <p className="mt-4 rounded-[var(--radius-sm)] border border-line bg-white/60 p-4 text-[11px] leading-relaxed text-graphite">
                <strong className="font-medium text-navy">Demo project data.</strong> Names, dimensions, bedrooms and handover dates on this page are
                fictional examples created for this concept and are not verified Sheltech specifications.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white py-16 md:py-24" aria-labelledby="gallery">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-brass">Architectural gallery</p>
              <h2 id="gallery" className="mt-4 font-display text-[clamp(1.9rem,1.4rem+2vw,3rem)] text-navy">
                {project.name} in four frames.
              </h2>
            </div>
            <p className="max-w-sm text-[13px] text-graphite">Select an image to open the full-screen viewer. Arrow keys step, Escape closes.</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {gallery.map((image, i) => (
              <button
                key={`${image.src}-${i}`}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Open image ${i + 1}: ${image.alt}`}
                className="group relative overflow-hidden rounded-[var(--radius-sm)] focus-visible:outline-offset-4"
              >
                <Photo
                  src={image.src}
                  alt=""
                  className={i === 0 ? 'aspect-[4/3] w-full sm:aspect-square' : 'aspect-[4/3] w-full'}
                  imgClassName="transition-transform duration-[900ms] ease-[var(--ease-cine)] group-hover:scale-[1.05]"
                />
                <span aria-hidden className="absolute inset-0 bg-navy-deep/0 transition-colors duration-300 group-hover:bg-navy-deep/25" />
                <span aria-hidden className="absolute right-3 bottom-3 inline-flex size-8 items-center justify-center rounded-full bg-white/0 text-white/0 transition-colors duration-300 group-hover:bg-white group-hover:text-navy">
                  <Expand className="size-3.5" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section className="bg-bone py-16 md:py-24" aria-labelledby="location">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <p className="eyebrow text-brass">Location</p>
            <h2 id="location" className="mt-4 font-display text-[clamp(1.9rem,1.4rem+2vw,3rem)] text-navy">
              {project.areaName}, {project.city}.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-graphite">{project.address}</p>
            <dl className="mt-8 space-y-4">
              {[
                ['Plot', project.plot],
                ['Frontage', 'Two-sided corner plot (demo)'],
                ['Approvals', 'RAJUK approval referenced in demo documents'],
              ].map(([label, value]) => (
                <div key={label} className="border-t border-line pt-3">
                  <dt className="text-[10px] tracking-[0.16em] text-graphite uppercase">{label}</dt>
                  <dd className="mt-1 text-[14px] text-navy">{value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <ButtonLink to="/contact" variant="outline" size="sm" iconRight={<ArrowUpRight className="size-3.5" aria-hidden />}>
                Arrange a site visit
              </ButtonLink>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[var(--radius-lg)] border border-line bg-[#ece7dc]">
            <div className="relative flex aspect-[4/3] items-center justify-center">
              <MapBackdrop />
              <div className="absolute" style={{ left: `${project.map.x}%`, top: `${project.map.y}%` }}>
                <span className="absolute -inset-6 rounded-full bg-brass/20" aria-hidden />
                <span className="relative flex size-5 items-center justify-center rounded-full border-[3px] border-white bg-brass shadow-lg" />
                <span className="absolute top-7 left-1/2 -translate-x-1/2 rounded-full bg-navy px-3 py-1 text-[10px] tracking-[0.12em] whitespace-nowrap text-bone uppercase">
                  {project.name}
                </span>
              </div>
            </div>
            <p className="absolute bottom-3 left-4 text-[10px] tracking-[0.18em] text-navy/40 uppercase">Illustrative map · not to scale</p>
          </div>
        </div>
      </section>

      {/* Next */}
      <section className="on-dark bg-navy-deep" aria-label="Next project">
        <Link to={`/projects/${next.slug}`} className="group container-page flex flex-col gap-8 py-14 md:flex-row md:items-center md:justify-between md:py-20">
          <div>
            <p className="eyebrow text-brass-soft">Next project</p>
            <p className="mt-3 font-display text-[clamp(2rem,1.5rem+2.4vw,3.6rem)] text-bone transition-colors group-hover:text-brass-soft">{next.name}</p>
            <p className="mt-2 text-[13px] text-bone/50">
              {next.division} · {next.areaName} · {next.year}
            </p>
          </div>
          <span
            aria-hidden
            className="inline-flex size-14 items-center justify-center rounded-full border border-white/25 text-bone transition-all duration-500 group-hover:border-brass group-hover:bg-brass group-hover:text-navy-deep"
          >
            <ArrowUpRight className="size-5" />
          </span>
        </Link>
      </section>

      <Lightbox images={gallery} index={index} onIndex={setIndex} onClose={() => setIndex(null)} title={project.name} />
    </>
  )
}

function MapBackdrop() {
  return (
    <svg viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden>
      <rect width="600" height="450" fill="#ece7dc" />
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 10 }).map((__, c) => (
          <rect key={`${r}-${c}`} x={c * 60 + 8} y={r * 54 + 6} width={44} height={40} rx={2} fill="rgba(8,23,38,0.05)" stroke="rgba(8,23,38,0.14)" strokeWidth={0.6} />
        )),
      )}
      <path d="M-20 330 C 120 290, 220 360, 340 330 S 520 270, 620 310" fill="none" stroke="rgba(47,115,145,0.24)" strokeWidth="46" />
      <path d="M0 180 H600" stroke="rgba(8,23,38,0.16)" strokeWidth="8" />
      <path d="M250 0 V450" stroke="rgba(8,23,38,0.16)" strokeWidth="7" />
      <path d="M450 0 V450" stroke="rgba(8,23,38,0.12)" strokeWidth="4" />
    </svg>
  )
}
