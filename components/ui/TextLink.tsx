import { AnchorHTMLAttributes, ReactNode } from 'react'
import Link from '../Link'

interface Props extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string
  children: ReactNode
}

export const textLinkClasses =
  'text-accent hover:text-accent-hover font-medium underline-offset-4 transition-colors hover:underline'

/** Accent-coloured inline/text link with an underline on hover. */
export default function TextLink({ href, className = '', children, ...rest }: Props) {
  return (
    <Link href={href} className={`${textLinkClasses} ${className}`} {...rest}>
      {children}
    </Link>
  )
}
