import { ButtonHTMLAttributes, ReactNode } from 'react'
import Link from '../Link'

type Variant = 'primary' | 'secondary'
type Size = 'sm' | 'md'

const base =
  'rounded-control inline-flex items-center justify-center gap-2 font-medium transition-colors disabled:pointer-events-none disabled:opacity-50'

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-accent-fg hover:bg-accent-hover',
  secondary: 'border-border-strong bg-bg text-fg hover:bg-surface hover:border-fg/40 border',
}

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-sm',
  md: 'h-10 px-4 text-sm',
}

export function buttonClasses(variant: Variant = 'primary', size: Size = 'md', extra = '') {
  return `${base} ${variants[variant]} ${sizes[size]} ${extra}`.trim()
}

interface CommonProps {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
}

type LinkButtonProps = CommonProps & { href: string; 'aria-label'?: string }
type NativeButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'className' | 'children'> & { href?: undefined }

/** Primary / secondary button. Renders a link when `href` is given, otherwise a <button>. */
export default function Button(props: LinkButtonProps | NativeButtonProps) {
  const { variant = 'primary', size = 'md', className = '', children } = props

  if (props.href !== undefined) {
    return (
      <Link
        href={props.href}
        aria-label={props['aria-label']}
        className={buttonClasses(variant, size, className)}
      >
        {children}
      </Link>
    )
  }

  const { variant: _v, size: _s, className: _c, children: _ch, href: _h, ...rest } = props
  return (
    <button type="button" {...rest} className={buttonClasses(variant, size, className)}>
      {children}
    </button>
  )
}
