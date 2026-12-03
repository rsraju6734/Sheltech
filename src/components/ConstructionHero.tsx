import { ArrowDown, ArrowUpRight, Check, Pause, Play, RotateCcw } from 'lucide-react'
import { useCallback, useEffect, useRef, useState } from 'react'

import { HERO, HERO_VIDEO, MILESTONES } from '../content'
import { cx } from '../lib/cx'
import { prefersReducedMotion } from '../lib/gsap'
import { Button, ButtonLink } from './Button'

/**
 * The hero film.
 *
 * This is a real MP4 background film, not a CSS build-up and not a slideshow:
 * the construction you see is footage of an empty plot becoming a completed
 * building. Nothing here synthesises the construction sequence — the component
 * only plays the file, reports its genuine playback position, and falls back to
 * the architectural still if the file is missing.
 *
 * Film files (see docs/hero-video-production.md):
 *   /videos/construction-hero-1080.mp4   desktop
 *   /videos/construction-hero-720.mp4    mobile
 */
const STAGE_MARKS = [0, 0.13, 0.27, 0.47, 0.67, 0.87]

function formatTime(seconds: number) {
  const s = Math.max(0, Math.floor(seconds))
  return `0:${String(s).padStart(2, '0')}`
}

export function ConstructionHero() {
  const reduced = prefersReducedMotion()
  const videoRef = useRef<HTMLVideoElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const timeRef = useRef<HTMLSpanElement>(null)

  const [source] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches ? HERO_VIDEO.mobile : HERO_VIDEO.desktop,
  )
  const [started, setStarted] = useState(false)
  const [paused, setPaused] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const [stage, setStage] = useState(0)

  const tryPlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    // Some browsers ignore the muted attribute until it is set on the element.
    video.muted = true
    const attempt = video.play()
    if (attempt) attempt.catch(() => setPaused(true))
  }, [])

  /* Autoplay the film; if the browser refuses, the play control stays visible. */
  useEffect(() => {
    if (reduced) return
    const video = videoRef.current
    if (video && video.readyState >= 2) tryPlay()
  }, [reduced, tryPlay])

  /* If the MP4 is absent the poster remains, and we say so instead of faking it. */
  useEffect(() => {
    if (reduced) return
    const timer = window.setTimeout(() => {
      const video = videoRef.current
      if (video && video.readyState === 0) setUnavailable(true)
    }, 9000)
    return () => window.clearTimeout(timer)
  }, [reduced])

  const toggle = () => {
    const video = videoRef.current
    if (!video || unavailable) return
    if (video.paused) {
      tryPlay()
    } else {
      video.pause()
    }
  }

  const replay = () => {
    const video = videoRef.current
    if (!video || unavailable) return
    video.currentTime = 0
    tryPlay()
  }

  /* Playback position drives the readouts; React only re-renders on stage change. */
  const onTimeUpdate = () => {
    const video = videoRef.current
    if (!video || !video.duration) return
    const progress = Math.min(1, video.currentTime / video.duration)
    if (barRef.current) barRef.current.style.transform = `scaleX(${progress})`
    if (timeRef.current) timeRef.current.textContent = formatTime(video.currentTime)
    const next = STAGE_MARKS.reduce((acc, mark, i) => (progress >= mark ? i : acc), 0)
    setStage(next)
  }

  /* "B" replays the film, as before. */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || reduced) return
      const target = e.target as HTMLElement | null
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return
      if (e.key === 'b' || e.key === 'B') replay()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [reduced])

  const current = MILESTONES[stage]
  const showFilm = !reduced && !unavailable

  return (
    <section
      aria-label="Construction film: Meridian Square, from empty plot to completed building"
      className="on-dark relative isolate min-h-[100svh] w-full overflow-hidden bg-navy-deep text-bone lg:h-[100svh]"
    >
      {/* ---- Film layer ---- */}
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        {/* Poster: the completed building, painted immediately while the film loads. */}
        <img
          src={HERO_VIDEO.poster}
          alt=""
          fetchPriority="high"
          decoding="sync"
          className="hero-video absolute inset-0 size-full object-cover object-center"
        />

        {!reduced && (
          <video
            ref={videoRef}
            className={cx(
              'hero-video absolute inset-0 size-full object-cover object-center transition-opacity duration-[1400ms] ease-[var(--ease-cine)]',
              started ? 'opacity-100' : 'opacity-0',
            )}
            poster={HERO_VIDEO.poster}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            tabIndex={-1}
            onPlaying={() => {
              setStarted(true)
              setPaused(false)
              setUnavailable(false)
            }}
            onPlay={() => setPaused(false)}
            onPause={() => setPaused(true)}
            onTimeUpdate={onTimeUpdate}
            onError={() => setUnavailable(true)}
          >
            <source src={source} type="video/mp4" onError={() => setUnavailable(true)} />
          </video>
        )}

        {/* When the film cannot play, the completed building replaces the empty plot. */}
        {(reduced || unavailable) && (
          <img
            src={HERO_VIDEO.fallback}
            alt=""
            decoding="sync"
            className="hero-video absolute inset-0 size-full object-cover object-center"
          />
        )}

        {/* Legibility and depth — unchanged from the existing hero design. */}
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/92 via-navy-deep/55 to-navy-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/85 via-transparent to-navy-deep/45" />
        <div className="absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(4,13,23,0.55)]" />
      </div>

      {/* ---- Content ---- */}
      <div className="container-page relative flex min-h-[100svh] flex-col justify-end pt-28 pb-10 lg:h-full lg:min-h-0 lg:justify-center lg:pt-24 lg:pb-24">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_310px] lg:gap-10">
          <div className="glass-panel w-full max-w-[520px] rounded-[var(--radius-lg)] p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="eyebrow text-brass-soft">{HERO.label}</p>
              <span className="font-sans text-[10px] tracking-[0.2em] text-white/40 uppercase">Gulshan Avenue · Dhaka</span>
            </div>
            <h1 className="mt-6 font-display text-[clamp(2.4rem,1.6rem+2.4vw,3.6rem)] text-white">
              The future
              <br />
              takes shape.
            </h1>
            <p className="mt-5 text-[15px] text-white/65">{HERO.subtitle}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink
                to="/projects/meridian-square"
                variant="brass"
                size="lg"
                iconRight={<ArrowUpRight className="size-4" aria-hidden />}
                className="justify-between sm:flex-1"
              >
                Explore project
              </ButtonLink>
              <Button
                variant="outline-light"
                size="lg"
                onClick={replay}
                disabled={!showFilm || paused}
                icon={<RotateCcw className="size-3.5" aria-hidden />}
              >
                Replay
              </Button>
            </div>

            {/* Genuine loading / availability state, never a simulated build. */}
            {!reduced && !started && !unavailable && (
              <div className="mt-6">
                <div className="flex items-center justify-between gap-3">
                  <p className="eyebrow text-[10px] text-brass-soft">Preparing construction film</p>
                  <span className="text-[10px] tracking-[0.16em] text-white/40 uppercase">15s</span>
                </div>
                <div className="mt-3 h-px w-full overflow-hidden bg-white/15">
                  <div className="h-full w-1/3 animate-[marquee_1.6s_linear_infinite] bg-brass-soft" />
                </div>
              </div>
            )}

            {unavailable && !reduced && (
              <p className="mt-6 text-[12px] leading-relaxed text-white/45">
                The construction film is not in this build yet — showing the completed building still. See{' '}
                <span className="text-white/65">docs/hero-video-production.md</span> for the film spec.
              </p>
            )}

            {reduced && (
              <p className="mt-6 text-[12px] leading-relaxed text-white/45">
                Reduced motion is on, so the film is not played. The completed building is shown instead.
              </p>
            )}

            {!reduced && started && (
              <p className="mt-6 text-[11px] tracking-[0.14em] text-white/35 uppercase">
                Construction film · press <kbd className="rounded border border-white/30 px-1.5 py-0.5 font-sans text-[10px] text-white/70">B</kbd> to replay
              </p>
            )}
          </div>

          {/* Film readout — real playback position, not a scripted counter. */}
          {showFilm && (
            <div className="rounded-[var(--radius-md)] border border-white/12 bg-navy-deep/45 p-4 backdrop-blur-md">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow text-[10px] text-white/45">Construction film</p>
                <button
                  type="button"
                  onClick={toggle}
                  aria-label={paused ? 'Play construction film' : 'Pause construction film'}
                  className="inline-flex size-7 items-center justify-center rounded-full border border-white/20 text-white/70 transition-colors hover:border-white/50 hover:text-white"
                >
                  {paused ? <Play className="size-3 fill-current" aria-hidden /> : <Pause className="size-3" aria-hidden />}
                </button>
              </div>

              <div className="mt-3 h-[3px] w-full overflow-hidden rounded-full bg-white/15">
                <div ref={barRef} className="h-full w-full origin-left scale-x-0 bg-brass-soft" />
              </div>
              <div className="mt-2 flex items-center justify-between text-[10px] tracking-[0.16em] text-white/35 uppercase">
                <span aria-live="polite">{current.title}</span>
                <span ref={timeRef} className="tabular-nums">
                  0:00
                </span>
              </div>

              <ol className="mt-4 hidden border-t border-white/8 pt-2 lg:block">
                {MILESTONES.map((m, i) => {
                  const done = stage > i
                  const active = stage === i
                  return (
                    <li
                      key={m.id}
                      className={cx('flex items-start gap-3 border-t border-white/8 py-2 first:border-t-0 first:pt-0', i <= stage ? 'opacity-100' : 'opacity-35')}
                    >
                      <span
                        aria-hidden
                        className={cx(
                          'mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border text-[8px] transition-colors duration-500',
                          done ? 'border-brass bg-brass text-navy-deep' : active ? 'border-brass-soft bg-white/5' : 'border-white/25',
                        )}
                      >
                        {done ? <Check className="size-2.5" /> : active ? <span className="size-1.5 rounded-full bg-brass-soft" /> : null}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[10px] font-medium tracking-[0.12em] text-white uppercase">{m.title}</p>
                        <p className="mt-0.5 truncate text-[10px] text-white/40">{m.detail}</p>
                      </div>
                      <span className="ml-auto shrink-0 pt-0.5 font-sans text-[9px] tracking-wider text-white/30 tabular-nums">{m.time}</span>
                    </li>
                  )
                })}
              </ol>
            </div>
          )}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
        <span className="flex items-center gap-2 text-[10px] tracking-[0.22em] text-white/35 uppercase">
          <ArrowDown className="size-3.5 animate-bounce" aria-hidden />
          Scroll to explore
        </span>
      </div>

      <p className="sr-only">
        This hero plays a fifteen-second architectural construction film of Meridian Square, from the cleared plot through foundation, frame,
        stone and glass to the completed building. Use the pause control to stop it, or press the B key to replay. Visitors who prefer reduced
        motion see the completed building as a still image.
      </p>
    </section>
  )
}
