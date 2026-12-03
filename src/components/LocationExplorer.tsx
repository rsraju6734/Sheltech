import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import type { Project } from '../content'
import { cx } from '../lib/cx'

/**
 * An illustrative map of the project locations, drawn in SVG. It is a designed
 * diagram rather than a live mapping service: no API key, no third-party tiles,
 * no tracking. The positions are relative, not geographic.
 */
export function LocationExplorer({ projects, tone = 'light' }: { projects: Project[]; tone?: 'light' | 'dark' }) {
  const [selected, setSelected] = useState(projects[0]?.slug ?? '')
  const active = projects.find((p) => p.slug === selected) ?? projects[0]
  const dark = tone === 'dark'

  return (
    <div className={cx('grid gap-6 lg:grid-cols-[1.55fr_1fr]', dark && 'on-dark')}>
      <div
        className={cx(
          'relative overflow-hidden rounded-[var(--radius-lg)] border',
          dark ? 'border-white/12 bg-navy-deep' : 'border-line bg-[#ece7dc]',
        )}
      >
        <div className="relative aspect-[16/11] w-full sm:aspect-[16/9]">
          <MapArt dark={dark} />
          {projects.map((p) => {
            const isActive = p.slug === active?.slug
            return (
              <button
                key={p.slug}
                type="button"
                onClick={() => setSelected(p.slug)}
                onMouseEnter={() => setSelected(p.slug)}
                aria-pressed={isActive}
                aria-label={`${p.name}, ${p.areaName}`}
                style={{ left: `${p.map.x}%`, top: `${p.map.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 focus-visible:outline-offset-4"
              >
                <span
                  className={cx(
                    'relative flex size-9 items-center justify-center rounded-full border transition-all duration-500',
                    isActive
                      ? 'scale-110 border-brass bg-brass text-navy-deep shadow-[0_0_0_6px_rgb(195_154_95/0.22)]'
                      : dark
                        ? 'border-white/40 bg-navy/80 text-white'
                        : 'border-navy/25 bg-white/90 text-navy',
                  )}
                >
                  <MapPin className="size-4" aria-hidden />
                </span>
                <span
                  className={cx(
                    'pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full px-2.5 py-1 text-[10px] tracking-[0.1em] whitespace-nowrap uppercase transition-opacity duration-300',
                    isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100',
                    dark ? 'bg-navy-deep/90 text-white' : 'bg-navy text-bone',
                  )}
                >
                  {p.name}
                </span>
              </button>
            )
          })}
        </div>
        <p className={cx('absolute bottom-3 left-4 text-[10px] tracking-[0.18em] uppercase', dark ? 'text-white/35' : 'text-navy/40')}>
          Illustrative map · not to scale
        </p>
      </div>

      <div className={cx('flex flex-col justify-between rounded-[var(--radius-lg)] border p-6', dark ? 'border-white/12 bg-white/[0.04]' : 'border-line bg-white')}>
        {active ? (
          <>
            <div>
              <p className={cx('eyebrow', dark ? 'text-brass-soft' : 'text-brass')}>{active.division}</p>
              <h3 className={cx('mt-3 font-display text-[clamp(1.6rem,1.3rem+1.2vw,2.4rem)]', dark ? 'text-bone' : 'text-navy')}>{active.name}</h3>
              <p className={cx('mt-2 text-[14px]', dark ? 'text-bone/60' : 'text-graphite')}>
                {active.address}
              </p>

              <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4">
                {[
                  ['Status', active.status],
                  ['Floors', String(active.storeys)],
                  ['Handover', active.handover],
                  ['Plot', active.plot],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className={cx('text-[10px] tracking-[0.18em] uppercase', dark ? 'text-bone/40' : 'text-graphite/70')}>{label}</dt>
                    <dd className={cx('mt-1 text-[13px] leading-snug', dark ? 'text-bone/85' : 'text-navy')}>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <Link
              to={`/projects/${active.slug}`}
              className={cx(
                'mt-8 inline-flex h-11 items-center justify-between gap-4 rounded-full border px-5 text-[11px] font-medium tracking-[0.16em] uppercase transition-colors',
                dark ? 'border-white/30 text-white hover:bg-white hover:text-navy' : 'border-navy/25 text-navy hover:bg-navy hover:text-bone',
              )}
            >
              Explore project
              <span aria-hidden>→</span>
            </Link>
          </>
        ) : (
          <p className={cx('text-sm', dark ? 'text-bone/60' : 'text-graphite')}>No projects match these filters.</p>
        )}
      </div>
    </div>
  )
}

function MapArt({ dark }: { dark: boolean }) {
  const line = dark ? 'rgba(143,192,212,0.28)' : 'rgba(8,23,38,0.16)'
  const block = dark ? 'rgba(143,192,212,0.07)' : 'rgba(8,23,38,0.05)'
  const river = dark ? 'rgba(47,115,145,0.32)' : 'rgba(47,115,145,0.24)'
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label="Illustrative diagram of Dhaka project locations">
      <rect width="800" height="500" fill={dark ? '#040d17' : '#ece7dc'} />
      {/* City blocks */}
      {Array.from({ length: 9 }).map((_, row) =>
        Array.from({ length: 13 }).map((__, col) => (
          <rect
            key={`${row}-${col}`}
            x={col * 62 + 10}
            y={row * 56 + 8}
            width={46}
            height={40}
            rx={2}
            fill={block}
            stroke={line}
            strokeWidth={0.6}
          />
        )),
      )}
      {/* River */}
      <path d="M-20 372 C 120 330, 210 400, 330 372 S 540 300, 640 340 S 760 386, 840 350 L 840 430 C 760 460, 640 420, 540 440 S 300 470, 180 440 S 40 420, -20 432 Z" fill={river} />
      {/* Primary roads */}
      <path d="M0 196 H800" stroke={line} strokeWidth={7} />
      <path d="M312 0 V500" stroke={line} strokeWidth={6} />
      <path d="M600 0 V500" stroke={line} strokeWidth={5} />
      <path d="M0 96 L800 64" stroke={line} strokeWidth={3} />
      <path d="M0 300 L 800 260" stroke={line} strokeWidth={3} />
      <path d="M120 0 L 150 500" stroke={line} strokeWidth={2.5} />
      <path d="M720 0 V 500" stroke={line} strokeWidth={2.5} />
      {/* Landmarks */}
      <circle cx="392" cy="214" r="3" fill={dark ? '#8fc0d4' : '#274a63'} opacity={0.5} />
      <circle cx="470" cy="160" r="3" fill={dark ? '#8fc0d4' : '#274a63'} opacity={0.5} />
      <text x="24" y="480" fill={dark ? 'rgba(245,242,236,0.35)' : 'rgba(8,23,38,0.35)'} fontFamily="Instrument Sans, sans-serif" fontSize="11" letterSpacing="3">
        DHAKA
      </text>
    </svg>
  )
}
