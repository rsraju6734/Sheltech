import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'

import { IconButton } from './Button'

export type GalleryImage = { src: string; alt: string }

/** Full-screen gallery viewer: arrows step, Escape closes, focus is contained. */
export function Lightbox({
  images,
  index,
  onIndex,
  onClose,
  title,
}: {
  images: GalleryImage[]
  index: number | null
  onIndex: (i: number) => void
  onClose: () => void
  title: string
}) {
  if (index === null) return null
  return createPortal(<Panel images={images} index={index} onIndex={onIndex} onClose={onClose} title={title} />, document.body)
}

function Panel({
  images,
  index,
  onIndex,
  onClose,
  title,
}: {
  images: GalleryImage[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
  title: string
}) {
  const panelRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeRef.current?.focus()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onIndex((index + 1) % images.length)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + images.length) % images.length)
      if (e.key === 'Tab') {
        const nodes = panelRef.current?.querySelectorAll<HTMLElement>('button, [href]')
        if (!nodes || nodes.length === 0) return
        const first = nodes[0]
        const last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [images.length, index, onClose, onIndex])

  const image = images[index]

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: image ${index + 1} of ${images.length}`}
      className="on-dark fixed inset-0 z-[85] flex flex-col bg-navy-deep/96 text-bone backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 md:px-10">
        <p className="text-[12px] tracking-[0.16em] text-bone/50 uppercase">
          {title} <span className="mx-2 text-bone/25">/</span> <span className="tabular-nums">{String(index + 1).padStart(2, '0')} — {String(images.length).padStart(2, '0')}</span>
        </p>
        <IconButton ref={closeRef} tone="glass" label="Close gallery" onClick={onClose}>
          <X className="size-5" />
        </IconButton>
      </div>

      <div className="flex flex-1 items-center justify-center px-4 pb-4 md:px-20">
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          className="max-h-[calc(100svh-12rem)] w-auto max-w-full rounded-[var(--radius-sm)] object-contain"
        />
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-white/10 px-5 py-5 md:px-10">
        <p className="hidden max-w-lg text-[13px] text-bone/50 sm:block">{image.alt}</p>
        <div className="ml-auto flex gap-2">
          <IconButton tone="glass" label="Previous image" onClick={() => onIndex((index - 1 + images.length) % images.length)}>
            <ArrowLeft className="size-4" />
          </IconButton>
          <IconButton tone="glass" label="Next image" onClick={() => onIndex((index + 1) % images.length)}>
            <ArrowRight className="size-4" />
          </IconButton>
        </div>
      </div>
    </div>
  )
}
