import { Filter, X } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router'

import { Button } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { DIVISIONS, LOCATIONS, PROJECTS, STATUSES, type Division, type ProjectStatus } from '../content'
import { useDocumentTitle } from '../lib/useDocumentTitle'

type Props = {
  /** When set, the page is a division landing page and the division filter is fixed. */
  division?: Division
  title?: string
  intro?: string
}

const TYPE_OPTIONS = Array.from(new Set(PROJECTS.map((p) => p.type)))

export function Projects({ division, title, intro }: Props) {
  useDocumentTitle(division ?? 'Projects')
  const [params, setParams] = useSearchParams()

  const filters = useMemo(
    () => ({
      division: division ?? params.get('division') ?? '',
      type: params.get('type') ?? '',
      status: params.get('status') ?? '',
      location: params.get('location') ?? '',
    }),
    [division, params],
  )

  const results = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          (!filters.division || p.division === filters.division) &&
          (!filters.type || p.type === filters.type) &&
          (!filters.status || p.status === filters.status) &&
          (!filters.location || p.areaName === filters.location),
      ),
    [filters],
  )

  const activeCount = Object.entries(filters).filter(([key, v]) => v && key !== 'division').length + (division ? 0 : filters.division ? 1 : 0)

  function setFilter(key: keyof typeof filters, value: string) {
    const next = new URLSearchParams(params)
    if (key !== 'division' || !division) {
      if (value) next.set(key, value)
      else next.delete(key)
    }
    setParams(next, { replace: true })
  }

  function clear() {
    setParams(new URLSearchParams(), { replace: true })
  }

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-14 text-bone md:pt-36 md:pb-20">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative">
          <nav aria-label="Breadcrumb" className="text-[11px] tracking-[0.14em] text-bone/40 uppercase">
            <a href="/" className="hover:text-bone">
              Home
            </a>
            <span aria-hidden className="mx-2">
              /
            </span>
            <span className="text-bone/70">{division ?? 'Projects'}</span>
          </nav>
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
            <div>
              <p className="eyebrow text-brass-soft">{division ? `${division} portfolio` : 'The portfolio'}</p>
              <h1 className="mt-5 font-display text-[clamp(2.6rem,1.7rem+4.6vw,6rem)] text-bone">
                {title ?? 'Buildings with a point of view.'}
              </h1>
            </div>
            <p className="max-w-md text-[14px] leading-relaxed text-bone/60 lg:pb-3">
              {intro ??
                'Commercial landmarks, residential towers and mixed-use addresses across Dhaka. Every specification, size and handover date here is demonstration content for this concept build.'}
            </p>
          </div>
        </div>
      </header>

      <section className="bg-bone py-10 md:py-14">
        <div className="container-page">
          <div className="rounded-[var(--radius-lg)] border border-line bg-white p-4 shadow-[var(--shadow-card)] sm:p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 hidden items-center gap-2 text-[10px] tracking-[0.18em] text-graphite uppercase sm:inline-flex">
                <Filter className="size-3.5" aria-hidden /> Filter
              </span>
              <FilterSelect
                label="Division"
                value={filters.division}
                onChange={(v) => setFilter('division', v)}
                options={DIVISIONS}
                disabled={Boolean(division)}
                allLabel="All divisions"
              />
              <FilterSelect label="Project type" value={filters.type} onChange={(v) => setFilter('type', v)} options={TYPE_OPTIONS} allLabel="All types" />
              <FilterSelect
                label="Status"
                value={filters.status}
                onChange={(v) => setFilter('status', v)}
                options={STATUSES as readonly ProjectStatus[]}
                allLabel="Any status"
              />
              <FilterSelect label="Location" value={filters.location} onChange={(v) => setFilter('location', v)} options={LOCATIONS} allLabel="All locations" />
              {activeCount > 0 && (
                <Button variant="ghost" size="sm" onClick={clear} icon={<X className="size-3.5" aria-hidden />}>
                  Clear
                </Button>
              )}
              <p aria-live="polite" className="ml-auto text-[11px] tracking-[0.14em] text-graphite uppercase">
                {results.length} {results.length === 1 ? 'project' : 'projects'}
              </p>
            </div>
          </div>

          {results.length ? (
            <div className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {results.map((p, i) => (
                <Reveal key={p.slug} delay={(i % 3) * 0.06} className="relative">
                  <ProjectCard project={p} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-start gap-4 rounded-[var(--radius-lg)] border border-dashed border-line-strong bg-white/60 p-10">
              <p className="font-display text-2xl text-navy">No projects match those filters.</p>
              <p className="max-w-md text-sm text-graphite">
                Try a different division or clear the filters to see the full portfolio of {PROJECTS.length} developments.
              </p>
              <Button variant="outline" size="sm" onClick={clear}>
                Clear filters
              </Button>
            </div>
          )}

          <div className="mt-14 flex flex-col gap-3 rounded-[var(--radius-md)] border border-line bg-white/60 p-5 text-[12px] leading-relaxed text-graphite sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl">
              <strong className="font-medium text-navy">About this data.</strong> Project names, dimensions, status and handover dates are fictional
              demonstration content created for this independent concept. They are not verified Sheltech specifications.
            </p>
            <span className="eyebrow shrink-0 text-[10px] text-brass">Demo content</span>
          </div>
        </div>
      </section>
    </>
  )
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
  allLabel,
  disabled,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  options: readonly string[]
  allLabel: string
  disabled?: boolean
}) {
  return (
    <label className="relative">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="h-10 appearance-none rounded-full border border-line bg-bone pr-8 pl-4 text-[12px] text-navy transition-colors hover:border-navy/40 focus:border-navy focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value="">{allLabel}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <svg aria-hidden viewBox="0 0 16 16" className="pointer-events-none absolute top-1/2 right-3 size-3 -translate-y-1/2 fill-none stroke-graphite stroke-2">
        <path d="M3 6l5 5 5-5" />
      </svg>
    </label>
  )
}
