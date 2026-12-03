import { ArrowUpRight, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router'

import { IconButton } from '../components/Button'
import { Photo } from '../components/Photo'
import { Reveal } from '../components/Reveal'
import { IMAGES, MEDIA, type MediaItem } from '../content'
import { cx } from '../lib/cx'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const KINDS = ['All', 'News', 'Event', 'Project update', 'Gallery', 'Video'] as const

export function Media() {
  useDocumentTitle('Media center')
  const [kind, setKind] = useState<(typeof KINDS)[number]>('All')
  const [open, setOpen] = useState<MediaItem | null>(null)

  const items = useMemo(() => (kind === 'All' ? MEDIA : MEDIA.filter((m) => m.kind === kind)), [kind])

  return (
    <>
      <header className="relative overflow-hidden bg-navy-deep pt-28 pb-14 text-bone md:pt-36 md:pb-20">
        <div className="absolute inset-0 opacity-[0.09] blueprint-grid" aria-hidden />
        <div className="container-page relative grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <p className="eyebrow text-brass-soft">Media center</p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,1.7rem+4.2vw,5.6rem)] text-bone">From the studio and the site.</h1>
          </div>
          <p className="max-w-md text-[14px] leading-relaxed text-bone/60 lg:pb-2">
            News, events, project updates, galleries and film. Press enquiries go to{' '}
            <a href="mailto:press@sheltech.example" className="link-underline text-bone">
              press@sheltech.example
            </a>
            .
          </p>
        </div>
      </header>

      <section className="bg-bone py-10 md:py-14">
        <div className="container-page">
          <div className="scrollbar-none -mx-1 flex gap-2 overflow-x-auto px-1 pb-2" role="tablist" aria-label="Media types">
            {KINDS.map((k) => (
              <button
                key={k}
                role="tab"
                aria-selected={kind === k}
                onClick={() => setKind(k)}
                className={cx(
                  'h-10 shrink-0 rounded-full border px-4 text-[11px] tracking-[0.12em] uppercase transition-colors',
                  kind === k ? 'border-navy bg-navy text-bone' : 'border-line bg-white text-graphite hover:border-navy/40 hover:text-navy',
                )}
              >
                {k}
                <span className="ml-2 text-[10px] opacity-60">{k === 'All' ? MEDIA.length : MEDIA.filter((m) => m.kind === k).length}</span>
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {items.map((m, i) => (
              <Reveal key={m.slug} delay={(i % 3) * 0.06}>
                <article>
                  <button type="button" onClick={() => setOpen(m)} className="group block w-full text-left focus-visible:outline-offset-4">
                    <div className="relative overflow-hidden rounded-[var(--radius-md)]">
                      <Photo
                        src={IMAGES[m.image].src}
                        alt={IMAGES[m.image].alt}
                        className="aspect-[4/3] w-full"
                        imgClassName="transition-transform duration-[1000ms] ease-[var(--ease-cine)] group-hover:scale-[1.05]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/70 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 rounded-full border border-white/25 bg-navy-deep/50 px-3 py-1 text-[10px] tracking-[0.14em] text-white uppercase backdrop-blur">
                        {m.kind}
                      </span>
                      <span className="absolute right-3 bottom-3 inline-flex size-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white backdrop-blur transition-colors group-hover:bg-brass group-hover:text-navy-deep">
                        <ArrowUpRight className="size-4" aria-hidden />
                      </span>
                    </div>
                    <p className="mt-4 text-[10px] tracking-[0.16em] text-graphite/70 uppercase">
                      {new Date(m.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })} · {m.place}
                    </p>
                    <h2 className="mt-2 font-display text-[1.4rem] leading-tight text-navy group-hover:text-brass">{m.title}</h2>
                    <p className="mt-2 text-[13px] leading-relaxed text-graphite">{m.excerpt}</p>
                  </button>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {open && <MediaDialog item={open} onClose={() => setOpen(null)} />}
    </>
  )
}

function MediaDialog({ item, onClose }: { item: MediaItem; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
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
    }
  }, [onClose])

  return (
    <div className="fixed inset-0 z-[80] overflow-y-auto bg-navy-deep/80 p-4 backdrop-blur-sm md:p-8" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="media-dialog-title"
        onClick={(e) => e.stopPropagation()}
        className="mx-auto w-full max-w-3xl overflow-hidden rounded-[var(--radius-lg)] bg-bone shadow-[var(--shadow-float)]"
      >
        <div className="relative">
          <Photo src={IMAGES[item.image].src} alt={IMAGES[item.image].alt} className="aspect-[16/9] w-full" priority />
          <div className="absolute top-3 right-3">
            <IconButton ref={closeRef} label="Close" onClick={onClose} tone="glass">
              <X className="size-4" />
            </IconButton>
          </div>
        </div>
        <div className="p-6 md:p-9">
          <p className="text-[10px] tracking-[0.16em] text-brass uppercase">
            {item.kind} · {new Date(item.date).toLocaleDateString('en-GB', { day: '2-digit', month: 'long', year: 'numeric' })} · {item.place}
          </p>
          <h2 id="media-dialog-title" className="mt-3 font-display text-[clamp(1.7rem,1.4rem+1.6vw,2.6rem)] text-navy">
            {item.title}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-graphite">{item.excerpt}</p>
          {item.body?.map((p) => (
            <p key={p.slice(0, 20)} className="mt-4 text-[15px] leading-relaxed text-graphite">
              {p}
            </p>
          ))}

          {item.kind === 'Video' && (
            <div className="mt-6 rounded-[var(--radius-md)] border border-line bg-white p-5">
              <p className="eyebrow text-brass">Interactive sequence</p>
              <p className="mt-3 text-[14px] leading-relaxed text-graphite">
                No rendered video is published for this concept. The construction film is the interactive sequence on the home page.
              </p>
              <Link to="/" onClick={onClose} className="mt-4 inline-flex h-10 items-center gap-2 rounded-full bg-navy px-5 text-[11px] tracking-[0.14em] text-bone uppercase hover:bg-navy-soft">
                Play the sequence <ArrowUpRight className="size-3.5" aria-hidden />
              </Link>
            </div>
          )}

          {item.gallery && item.gallery.length > 0 && (
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {item.gallery.map((key, i) => (
                <Photo key={`${key}-${i}`} src={IMAGES[key].src} alt={IMAGES[key].alt} className="aspect-square w-full rounded-[var(--radius-sm)]" />
              ))}
            </div>
          )}

          <p className="mt-7 border-t border-line pt-4 text-[11px] leading-relaxed text-graphite/70">
            Demonstration content created for this independent design concept.
          </p>
        </div>
      </div>
    </div>
  )
}
