import { ArrowRight, LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'outline' | 'ghost' | 'light' | 'outline-light' | 'brass'
export type ButtonSize = 'sm' | 'md' | 'lg'

const base =
  'group/btn relative inline-flex select-none items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-medium tracking-[0.01em] transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-cine)] active:scale-[0.985] disabled:pointer-events-none disabled:opacity-40 aria-disabled:pointer-events-none aria-disabled:opacity-40'

const variants: Record<ButtonVariant, string> = {
  solid: 'bg-navy text-bone hover:bg-navy-soft',
  outline: 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-bone',
  ghost: 'text-navy hover:bg-navy/6',
  light: 'bg-bone text-navy hover:bg-white',
  'outline-light': 'on-dark border border-white/35 text-white hover:border-white hover:bg-white hover:text-navy',
  brass: 'bg-brass text-navy-deep hover:bg-brass-soft',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-[12px] tracking-[0.12em] uppercase',
  md: 'h-12 px-6 text-[12px] tracking-[0.14em] uppercase',
  lg: 'h-14 px-8 text-[13px] tracking-[0.16em] uppercase',
}

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

export function ButtonArrow({ className }: { className?: string }) {
  return (
    <ArrowRight
      className={cx(
        'size-4 transition-transform duration-[var(--duration-base)] ease-[var(--ease-cine)] group-hover/btn:translate-x-1',
        className,
      )}
      aria-hidden
    />
  )
}

type Common = {
  variant?: ButtonVariant
  size?: ButtonSize
  icon?: ReactNode
  iconRight?: ReactNode
  force?: 'hover' | 'focus' | 'pressed'
}

export function Button({
  variant = 'solid',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      className={cx(buttonClass(variant, size, className), 'disabled:cursor-wait')}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'solid', size = 'md', icon, iconRight, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </Link>
  )
}

export function IconButton({
  className,
  tone = 'default',
  size = 'md',
  label,
  ref,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'default' | 'navy' | 'glass' | 'bare'
  size?: 'sm' | 'md'
  label: string
  ref?: React.Ref<HTMLButtonElement>
}) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={cx(
        'inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,border-color,transform] duration-[var(--duration-fast)] active:scale-95 disabled:pointer-events-none disabled:opacity-40',
        size === 'md' ? 'size-11' : 'size-10',
        tone === 'default' && 'border border-line-strong bg-white text-navy hover:border-navy',
        tone === 'navy' && 'bg-navy text-bone hover:bg-navy-soft',
        tone === 'glass' && 'on-dark border border-white/25 bg-white/8 text-white backdrop-blur hover:bg-white/18',
        tone === 'bare' && 'text-current hover:bg-current/10',
        className,
      )}
      {...rest}
    />
  )
}
