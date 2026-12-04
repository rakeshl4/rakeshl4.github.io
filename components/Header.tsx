import siteMetadata from '@/data/siteMetadata'
import Logo from '@/data/logo.svg'
import Link from './Link'
import MobileNav from './MobileNav'
import NavLinks from './NavLinks'
import SearchButton from './SearchButton'
import SectionContainer from './SectionContainer'
import ThemeSwitch from './ThemeSwitch'

const Header = () => {
  const position = siteMetadata.stickyNav ? 'sticky top-0' : 'relative'

  return (
    <header className={`${position} border-border bg-bg z-50 border-b`}>
      <SectionContainer className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          aria-label={`${siteMetadata.headerTitle} home`}
          className="text-fg flex shrink-0 items-center gap-2.5"
        >
          <Logo viewBox="0 0 64 64" className="h-8 w-8" aria-hidden="true" />
          <span className="text-lg font-extrabold tracking-tight sm:text-xl">
            {siteMetadata.headerTitle}
          </span>
        </Link>
        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="hidden lg:block">
            <NavLinks />
          </nav>
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </SectionContainer>
    </header>
  )
}

export default Header
