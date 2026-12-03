import { ArrowUpRight, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router'

import { NAV, SITE } from '../content'
import { cx } from '../lib/cx'
import { ButtonLink, IconButton } from './Button'

function Wordmark({ tone }: { tone: 'light' | 'dark' }) {
  return (
    <Link to="/" className={cx('group flex items-center gap-3', tone === 'light' ? 'text-white' : 'text-navy')} aria-label="Sheltech — home">
      <span aria-hidden className="relative flex size-8 flex-col justify-center gap-[3px]">
        <span className={cx('h-[7px] w-full', tone === 'light' ? 'bg-brass-soft' : 'bg-brass')} />
        <span className={cx('h-[7px] w-[62%]', tone === 'light' ? 'bg-white/85' : 'bg-navy')} />
        <span className={cx('h-[7px] w-[78%]', tone === 'light' ? 'bg-white/45' : 'bg-navy/45')} />
      </span>
      <span className="font-display text-[20px] leading-none tracking-[0.2em]">Sheltech</span>
    </Link>
  )
}

const PRIMARY = NAV.slice(2, 7) // Projects, Residential, Commercial, Sapphire, Landowner

export function Header() {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  const glass = home && !scrolled

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3 md:pt-5">
        <div className="container-page">
          <div
            className={cx(
              'pointer-events-auto flex h-16 items-center justify-between gap-4 rounded-full border px-3 transition-[background-color,border-color,box-shadow,color] duration-500 md:h-[70px] md:px-5',
              glass
                ? 'border-white/15 bg-navy-deep/25 text-white backdrop-blur-xl'
                : 'border-line/80 bg-bone/92 text-navy shadow-[0_10px_40px_-24px_rgb(8_23_38/0.5)] backdrop-blur-xl',
            )}
          >
            <Wordmark tone={glass ? 'light' : 'dark'} />

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-1">
                {PRIMARY.map((n) => (
                  <li key={n.to}>
                    <NavLink
                      to={n.to}
                      className={({ isActive }) =>
                        cx(
                          'relative inline-flex h-9 items-center rounded-full px-3.5 text-[13px] font-medium transition-colors duration-300',
                          isActive
                            ? glass
                              ? 'text-white'
                              : 'text-navy'
                            : glass
                              ? 'text-white/70 hover:text-white'
                              : 'text-graphite hover:text-navy',
                        )
                      }
                    >
                      {({ isActive }) => (
                        <>
                          {n.label}
                          <span
                            aria-hidden
                            className={cx(
                              'absolute inset-x-3.5 -bottom-px h-px origin-left scale-x-0 transition-transform duration-300',
                              isActive && 'scale-x-100',
                              glass ? 'bg-brass-soft' : 'bg-brass',
                            )}
                          />
                        </>
                      )}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-haspopup="dialog"
                className={cx(
                  'inline-flex h-10 items-center gap-2 rounded-full px-3 text-[12px] font-medium tracking-[0.1em] uppercase transition-colors',
                  glass ? 'text-white/80 hover:bg-white/10 hover:text-white' : 'text-graphite hover:bg-navy/6 hover:text-navy',
                )}
              >
                <Menu className="size-4" aria-hidden />
                <span className="hidden sm:inline">Menu</span>
              </button>
              <div className="hidden sm:block">
                <ButtonLink to="/contact" size="sm" variant={glass ? 'light' : 'solid'} iconRight={<ArrowUpRight className="size-3.5" aria-hidden />}>
                  Enquire
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </header>
      {open && <MenuOverlay onClose={() => setOpen(false)} />}
    </>
  )
}

function MenuOverlay({ onClose }: { onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const opener = useRef<Element | null>(null)

  useEffect(() => {
    opener.current = document.activeElement
    closeRef.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
      if (opener.current instanceof HTMLElement) opener.current.focus()
    }
  }, [onClose])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="on-dark fixed inset-0 z-[70] overflow-y-auto bg-navy-deep text-bone"
    >
      <div className="blueprint-grid pointer-events-none absolute inset-0 opacity-[0.14]" aria-hidden />
      <div className="container-page relative flex min-h-svh flex-col py-6">
        <div className="flex items-center justify-between">
          <Wordmark tone="light" />
          <IconButton ref={closeRef} tone="glass" label="Close menu" onClick={onClose} className="rounded-full">
            <X className="size-5" />
          </IconButton>
        </div>

        <div className="mt-14 grid flex-1 gap-12 pb-10 lg:mt-20 lg:grid-cols-[1.35fr_1fr]">
          <nav aria-label="All sections">
            <p className="eyebrow text-brass-soft">Navigate</p>
            <ul className="mt-6 border-t border-white/10">
              {NAV.map((n, i) => (
                <li key={n.to} className="border-b border-white/10">
                  <NavLink
                    to={n.to}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cx(
                        'group flex items-baseline gap-4 py-3.5 transition-colors md:py-4',
                        isActive ? 'text-brass-soft' : 'text-bone hover:text-brass-soft',
                      )
                    }
                  >
                    <span className="w-6 font-sans text-[11px] tracking-widest text-bone/35 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="font-display text-[clamp(1.6rem,1.1rem+2.2vw,2.9rem)]">{n.label}</span>
                    <ArrowUpRight className="ml-auto size-5 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" aria-hidden />
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col justify-between gap-10">
            <div>
              <p className="eyebrow text-brass-soft">Head office</p>
              <address className="mt-5 text-[15px] leading-relaxed text-bone/75 not-italic">
                {SITE.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <div className="mt-6 flex flex-col gap-2 text-[15px]">
                <a href={SITE.phoneHref} className="link-underline w-fit text-bone">
                  {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`} className="link-underline w-fit text-bone/75">
                  {SITE.email}
                </a>
              </div>
            </div>
            <div>
              <p className="eyebrow text-brass-soft">Follow</p>
              <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-bone/70">
                {SITE.social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer noopener" className="link-underline">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-sm text-[12px] leading-relaxed text-bone/40">{SITE.conceptNotice}</p>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
