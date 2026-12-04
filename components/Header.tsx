import siteMetadata from '@/data/siteMetadata'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import NavLinks from './NavLinks'
import SearchButton from './SearchButton'
import SectionContainer from './SectionContainer'
import ThemeSwitch from './ThemeSwitch'

/** Split a CamelCase title ("BinaryTrails") so the last word can take the accent colour. */
function splitTitle(title: string): [string, string] {
  const match = title.match(/^(.+?)([A-Z][a-z0-9]+)$/)
  return match ? [match[1], match[2]] : [title, '']
}

const Header = () => {
  const position = siteMetadata.stickyNav ? 'sticky top-0' : 'relative'
  const [lead, tail] = splitTitle(siteMetadata.headerTitle)

  return (
    <header className={`${position} border-border bg-bg z-50 border-b`}>
      <SectionContainer className="flex h-(--bt-header-height) items-center justify-between gap-3 sm:gap-4">
        <Link
          href="/"
          aria-label={`${siteMetadata.headerTitle} home`}
          className="text-fg rounded-control flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3.5"
        >
          <Logo
            viewBox="0 0 128 128"
            className="h-9 w-9 shrink-0 sm:h-12 sm:w-12"
            aria-hidden="true"
          />
          <span className="font-wordmark text-[1.375rem] leading-[1.1] font-bold tracking-[-0.0267em] sm:text-[30px]">
            {lead}
            {tail && <span className="text-accent">{tail}</span>}
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-1.5">
          <nav aria-label="Primary" className="hidden lg:block">
            <NavLinks />
          </nav>
          <span aria-hidden="true" className="bg-border mx-2 hidden h-5 w-px lg:block" />
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </SectionContainer>
    </header>
  )
}

export default Header
