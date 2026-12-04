'use client'

import { usePathname } from 'next/navigation'
import Link from './Link'
import headerNavLinks from '@/data/headerNavLinks'

/** A section is active on its own URL and any nested URL; Home only on "/".
 * Tag pages belong to the Blog section (they share its topic sidebar). */
export function isActive(href: string, pathname: string | null): boolean {
  const path = (pathname || '/').replace(/\/+$/, '') || '/'
  if (href === '/') return path === '/'
  const under = (base: string) => path === base || path.startsWith(`${base}/`)
  return under(href) || (href === '/posts' && under('/tags'))
}

interface Props {
  variant?: 'desktop' | 'mobile'
  onNavigate?: () => void
}

export default function NavLinks({ variant = 'desktop', onNavigate }: Props) {
  const pathname = usePathname()

  if (variant === 'mobile') {
    return (
      <ul className="flex flex-col gap-1">
        {headerNavLinks.map((link) => {
          const active = isActive(link.href, pathname)
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onNavigate}
                aria-current={active ? 'page' : undefined}
                className={`rounded-control block px-3 py-2.5 text-base font-medium transition-colors ${
                  active ? 'bg-accent-subtle text-accent' : 'text-fg hover:bg-bg hover:text-accent'
                }`}
              >
                {link.title}
              </Link>
            </li>
          )
        })}
      </ul>
    )
  }

  return (
    <ul className="flex items-center gap-1">
      {headerNavLinks.map((link) => {
        const active = isActive(link.href, pathname)
        return (
          <li key={link.href}>
            <Link
              href={link.href}
              aria-current={active ? 'page' : undefined}
              className={`rounded-control relative block px-3 py-2 text-sm font-medium transition-colors ${
                active ? 'text-accent' : 'text-muted hover:text-fg'
              }`}
            >
              {link.title}
              {active && (
                <span
                  aria-hidden="true"
                  // Sits on the header's bottom border: half of (header height + 1px border - 2.25rem link height).
                  className="bg-accent absolute inset-x-3 bottom-[calc((2.25rem_-_1px_-_var(--bt-header-height))/2)] h-0.5 rounded-full"
                />
              )}
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
