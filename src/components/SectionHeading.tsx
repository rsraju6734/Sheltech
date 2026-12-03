import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'light',
  align = 'left',
  action,
  className,
}: {
  eyebrow: string
  title: ReactNode
  intro?: ReactNode
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
  action?: ReactNode
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={cx('flex flex-col gap-6', className)}>
      <div className={cx('flex flex-col gap-6', Boolean(action) && 'lg:flex-row lg:items-end lg:justify-between')}>
        <div className={cx('max-w-3xl', align === 'center' && 'mx-auto text-center')}>
          <p className={cx('eyebrow flex items-center gap-3', align === 'center' && 'justify-center', dark ? 'text-brass-soft' : 'text-brass')}>
            <span aria-hidden className={cx('h-px w-8', dark ? 'bg-brass-soft/60' : 'bg-brass/60')} />
            {eyebrow}
          </p>
          <h2 className={cx('mt-5 font-display text-[clamp(2rem,1.35rem+2.6vw,4.1rem)]', dark ? 'text-bone' : 'text-navy')}>
            {title}
          </h2>
          {intro && (
            <p className={cx('mt-5 max-w-2xl text-[15px] leading-relaxed md:text-base', align === 'center' && 'mx-auto', dark ? 'text-bone/65' : 'text-graphite')}>
              {intro}
            </p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  )
}
