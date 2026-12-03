import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../content'
import { IMAGES } from '../content'
import { cx } from '../lib/cx'
import { Photo } from './Photo'

/** Architectural project card: image, status, name, location, category. */
export function ProjectCard({ project, size = 'md', className }: { project: Project; size?: 'md' | 'lg'; className?: string }) {
  const image = IMAGES[project.cover]
  return (
    <article className={cx('group/card relative flex flex-col', className)}>
      <div className="relative overflow-hidden rounded-[var(--radius-md)] bg-stone">
        <Photo
          src={image.src}
          alt={image.alt}
          priority={size === 'lg'}
          className={cx('w-full', size === 'lg' ? 'aspect-[4/3]' : 'aspect-[5/4]')}
          imgClassName="transition-transform duration-[1100ms] ease-[var(--ease-cine)] group-hover/card:scale-[1.045]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-navy-deep/0 to-transparent opacity-80" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
          <span
            className={cx(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase backdrop-blur',
              project.status === 'Completed'
                ? 'border-white/25 bg-white/10 text-white'
                : project.status === 'Under Construction'
                  ? 'border-brass/50 bg-navy-deep/55 text-brass-soft'
                  : 'border-white/20 bg-navy-deep/40 text-white/80',
            )}
          >
            <span aria-hidden className={cx('size-1.5 rounded-full', project.status === 'Completed' ? 'bg-emerald-300' : project.status === 'Under Construction' ? 'bg-brass-soft' : 'bg-white/60')} />
            {project.status}
          </span>
          <span className="rounded-full border border-white/20 bg-navy-deep/40 px-2.5 py-1 font-sans text-[10px] tracking-[0.14em] text-white/80 uppercase backdrop-blur">
            {project.division}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-4">
          <p className="text-[12px] tracking-[0.14em] text-white/85 uppercase">
            {project.areaName} <span className="mx-1.5 text-white/40">/</span> {project.year}
          </p>
          <span
            aria-hidden
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-all duration-500 group-hover/card:border-brass group-hover/card:bg-brass group-hover/card:text-navy-deep"
          >
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>

      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="font-sans text-[11px] tracking-[0.18em] text-graphite/80 uppercase">
            {project.index} <span className="mx-1 text-stone-dark">/</span> {project.type}
          </p>
          <h3 className="mt-1.5 font-display text-[clamp(1.35rem,1.1rem+0.85vw,1.85rem)] text-navy">
            <Link
              to={`/projects/${project.slug}`}
              className="inline-flex min-h-10 items-center after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
            >
              {project.name}
            </Link>
          </h3>
        </div>
        <span className="mt-1 shrink-0 text-right text-[12px] leading-tight text-graphite tabular-nums">
          {project.storeys} <span className="block text-[10px] tracking-[0.14em] uppercase">Floors</span>
        </span>
      </div>
      <span aria-hidden className="pointer-events-none absolute -inset-2 rounded-[var(--radius-lg)] outline-2 outline-transparent group-has-[a:focus-visible]/card:outline-brass" />
    </article>
  )
}
