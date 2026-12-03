import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'

import { cx } from '../lib/cx'
import { prefersReducedMotion } from '../lib/gsap'

/**
 * Fades and lifts its children in when they first enter the viewport.
 *
 * Deliberately not tied to a requestAnimationFrame-driven library: if scripting
 * fails the content is simply visible, and a short failsafe reveals anything
 * already on screen so a throttled tab can never leave a blank section.
 */
export function Reveal({
  children,
  delay = 0,
  y = 26,
  className,
  as: Tag = 'div',
}: {
  children: ReactNode
  delay?: number
  y?: number
  className?: string
  as?: 'div' | 'section' | 'li' | 'article'
}) {
  const ref = useRef<HTMLElement | null>(null)
  const [armed, setArmed] = useState(false)
  const [shown, setShown] = useState(false)

  useLayoutEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      setShown(true)
      return
    }
    setArmed(true)
  }, [])

  useEffect(() => {
    if (!armed) return
    const el = ref.current
    if (!el) return

    const reveal = () => setShown(true)
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          reveal()
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.01 },
    )
    io.observe(el)

    // Failsafe: anything already in the viewport is shown even if the observer
    // callback is delayed by a background tab.
    const timer = window.setTimeout(() => {
      const rect = el.getBoundingClientRect()
      if (rect.top < window.innerHeight && rect.bottom > 0) reveal()
    }, 900)

    return () => {
      io.disconnect()
      window.clearTimeout(timer)
    }
  }, [armed])

  const hidden = armed && !shown

  return (
    <Tag
      ref={ref as never}
      style={hidden ? { opacity: 0, transform: `translateY(${y}px)` } : { opacity: 1, transform: 'none', transitionDelay: `${delay}s` }}
      className={cx('transition-[opacity,transform] duration-[900ms] ease-[var(--ease-cine)] will-change-[opacity,transform]', className)}
    >
      {children}
    </Tag>
  )
}
