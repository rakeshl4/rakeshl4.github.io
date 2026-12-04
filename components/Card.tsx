import { ReactNode } from 'react'
import { ArrowUpRight, Calendar, MapPin } from 'lucide-react'
import { formatDate } from 'pliny/utils/formatDate'
import siteMetadata from '@/data/siteMetadata'
import type { Talk } from '@/data/speakingData'
import Image from './Image'
import Link from './Link'
import Tag from './Tag'

/**
 * Shared card surface. Interactive cards get a subtle border/shadow change, never scaling.
 * Keyboard focus on the card's main link (marked data-card-link) rings the whole card;
 * focus on a nested link such as a tag rings only that link.
 */
export function CardShell({
  children,
  interactive = true,
  className = '',
}: {
  children: ReactNode
  interactive?: boolean
  className?: string
}) {
  const hover = interactive
    ? 'hover:border-accent/40 hover:shadow-card-hover has-[[data-card-link]:focus-visible]:border-accent/60 has-[[data-card-link]:focus-visible]:shadow-card-hover has-[[data-card-link]:focus-visible]:outline-2 has-[[data-card-link]:focus-visible]:outline-offset-2 has-[[data-card-link]:focus-visible]:outline-ring'
    : ''
  return (
    <div
      className={`group border-border bg-bg rounded-card shadow-card relative flex h-full flex-col border transition ${hover} ${className}`}
    >
      {children}
    </div>
  )
}

/** Title link stretched over the whole card, so each card has a single link target. */
const stretched = "after:absolute after:inset-0 after:rounded-card after:content-['']"

/** Props for a card's main link: stretched, accent on card hover, focus ring moved to the card. */
const cardLink = {
  'data-card-link': '',
  className: `group-hover:text-accent focus-visible:text-accent supports-[selector(:has(*))]:focus-visible:outline-none transition-colors ${stretched}`,
}

type Heading = 'h2' | 'h3'

interface ArticleCardProps {
  title: string
  href: string
  date: string
  summary?: string
  tags?: string[]
  as?: Heading
}

export function ArticleCard({ title, href, date, summary, tags, as: H = 'h2' }: ArticleCardProps) {
  return (
    <CardShell>
      <article className="flex flex-1 flex-col p-5 sm:p-6">
        <time dateTime={date} className="text-muted/85 text-sm tabular-nums">
          {formatDate(date, siteMetadata.locale)}
        </time>
        <H className="bt-card-title mt-1.5">
          <Link href={href} {...cardLink}>
            {title}
          </Link>
        </H>
        {summary && (
          <p className="text-muted mt-2 line-clamp-3 text-[0.9375rem] leading-relaxed">{summary}</p>
        )}
        {tags && tags.length > 0 && (
          <div className="relative z-10 mt-auto flex flex-wrap gap-1.5 pt-4">
            {tags.map((tag) => (
              <Tag key={tag} text={tag} />
            ))}
          </div>
        )}
      </article>
    </CardShell>
  )
}

interface ProjectCardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
  as?: Heading
}

export function ProjectCard({ title, description, imgSrc, href, as: H = 'h2' }: ProjectCardProps) {
  const external = href ? !href.startsWith('/') : false
  return (
    <CardShell interactive={Boolean(href)}>
      {imgSrc && (
        <Image
          alt=""
          src={imgSrc}
          className="border-border rounded-t-card aspect-video w-full border-b object-cover"
          width={544}
          height={306}
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-5 sm:p-6">
        <H className="text-fg text-xl leading-snug font-semibold tracking-tight">
          {href ? (
            <Link
              href={href}
              {...cardLink}
              className={`inline-flex items-center gap-1 ${cardLink.className}`}
            >
              {title}
              {external && (
                <>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </>
              )}
            </Link>
          ) : (
            title
          )}
        </H>
        <p className="text-muted text-base">{description}</p>
      </div>
    </CardShell>
  )
}

const talkLinkLabels: Record<keyof NonNullable<Talk['links']>, string> = {
  slides: 'Slides',
  recording: 'Recording',
  event: 'Event page',
}

export function SpeakingCard({ talk, as: H = 'h2' }: { talk: Talk; as?: Heading }) {
  const links = Object.entries(talk.links ?? {}).filter(([, url]) => Boolean(url)) as [
    keyof typeof talkLinkLabels,
    string,
  ][]
  return (
    <CardShell interactive={false}>
      <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
        <H className="text-fg text-xl leading-snug font-semibold tracking-tight">{talk.title}</H>
        <div className="text-muted flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span className="text-fg font-medium">{talk.event}</span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <time dateTime={talk.date}>{formatDate(talk.date, siteMetadata.locale)}</time>
          </span>
          {talk.location && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              {talk.location}
            </span>
          )}
        </div>
        {talk.description && <p className="text-muted text-base">{talk.description}</p>}
        {links.length > 0 && (
          <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-1 text-sm">
            {links.map(([kind, url]) => (
              <li key={kind}>
                <Link
                  href={url}
                  className="text-accent hover:text-accent-hover inline-flex items-center gap-1 font-medium transition-colors"
                >
                  {talkLinkLabels[kind]}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  <span className="sr-only">
                    {` for ${talk.title}`}
                    {url.startsWith('/') ? '' : ' (opens in a new tab)'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </CardShell>
  )
}

export default ProjectCard
