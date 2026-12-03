import { useState } from 'react'

import { cx } from '../lib/cx'

type PhotoProps = {
  src: string
  alt: string
  className?: string
  imgClassName?: string
  priority?: boolean
  sizes?: string
  /** Shown when the file cannot be loaded; keeps the layout honest. */
  fallbackLabel?: string
}

/**
 * Every image goes through here. It shows a stone-toned placeholder while the
 * file loads, fades in on decode, and swaps to a labelled panel if the file is
 * missing — so a broken image never leaves a blank rectangle or a broken icon.
 */
export function Photo({ src, alt, className, imgClassName, priority = false, sizes, fallbackLabel }: PhotoProps) {
  const [state, setState] = useState<'loading' | 'ready' | 'error'>('loading')

  return (
    <div className={cx('relative overflow-hidden bg-stone', state === 'loading' && 'skeleton', className)}>
      {state !== 'error' ? (
        <img
          src={src}
          alt={alt}
          sizes={sizes}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : 'auto'}
          onLoad={() => setState('ready')}
          onError={() => setState('error')}
          className={cx(
            'size-full object-cover transition-opacity duration-[900ms] ease-[var(--ease-cine)]',
            state === 'ready' ? 'opacity-100' : 'opacity-0',
            imgClassName,
          )}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="flex size-full flex-col items-center justify-center gap-2 bg-[linear-gradient(150deg,#0e2437,#081726)] p-6 text-center"
        >
          <span aria-hidden className="h-px w-10 bg-brass/70" />
          <span className="eyebrow text-[10px] text-brass-soft">{fallbackLabel ?? 'Image unavailable'}</span>
        </div>
      )}
    </div>
  )
}
