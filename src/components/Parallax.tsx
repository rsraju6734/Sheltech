import { useLayoutEffect, useRef } from 'react'

import { gsap, prefersReducedMotion } from '../lib/gsap'
import { cx } from '../lib/cx'

/** Photograph with a slow scroll-linked parallax; static under reduced motion. */
export function Parallax({
  src,
  alt,
  className,
  strength = 14,
  caption,
}: {
  src: string
  alt: string
  className?: string
  strength?: number
  caption?: string
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const imgRef = useRef<HTMLImageElement>(null)

  useLayoutEffect(() => {
    const wrap = wrapRef.current
    const img = imgRef.current
    if (!wrap || !img || prefersReducedMotion()) return
    const tween = gsap.fromTo(
      img,
      { yPercent: -strength / 2 },
      {
        yPercent: strength / 2,
        ease: 'none',
        scrollTrigger: { trigger: wrap, start: 'top bottom', end: 'bottom top', scrub: true },
      },
    )
    return () => {
      tween.scrollTrigger?.kill()
      tween.kill()
    }
  }, [strength])

  return (
    <figure className={cx('relative overflow-hidden bg-stone', className)}>
      <div ref={wrapRef} className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 size-full scale-[1.16] object-cover"
        />
      </div>
      {caption && (
        <figcaption className="absolute bottom-4 left-4 rounded-full bg-navy-deep/60 px-3 py-1.5 text-[10px] tracking-[0.18em] text-bone/70 uppercase backdrop-blur">
          {caption}
        </figcaption>
      )}
    </figure>
  )
}
