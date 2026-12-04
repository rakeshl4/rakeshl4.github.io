import { Rss } from 'lucide-react'
import Link from './Link'
import SectionContainer from './SectionContainer'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import SocialIcon from '@/components/social-icons'

export default function Footer() {
  const basePath = process.env.BASE_PATH || ''
  const sectionLinks = headerNavLinks.filter((link) => link.href !== '/')

  return (
    <footer className="border-border mt-16 border-t">
      <SectionContainer className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {sectionLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-muted hover:text-fg transition-colors">
                  {link.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-col gap-3 md:items-end">
          <div className="flex items-center gap-1">
            <SocialIcon kind="github" href={siteMetadata.github} size={5} />
            <SocialIcon kind="linkedin" href={siteMetadata.linkedin} size={5} />
            <a
              href={`${basePath}/feed.xml`}
              className="text-muted hover:text-fg rounded-control inline-flex h-9 w-9 items-center justify-center transition-colors"
            >
              <span className="sr-only">RSS feed</span>
              <Rss className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
          <p className="text-muted text-sm">
            © {new Date().getFullYear()} {siteMetadata.author}
          </p>
        </div>
      </SectionContainer>
    </footer>
  )
}
