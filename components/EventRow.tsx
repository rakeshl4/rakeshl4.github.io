import {
  CirclePlay,
  CodeXml,
  ExternalLink,
  Mic,
  MonitorPlay,
  Presentation,
  type LucideIcon,
} from 'lucide-react'
import type { EventResources, EventType, SiteEvent } from '@/data/eventsData'
import { formatEventDate } from 'lib/eventDates'
import Image from './Image'
import Link from './Link'

/** Resource links, in display order; only those present are shown. */
const resourceLinks: { key: keyof EventResources; label: string; icon: LucideIcon }[] = [
  { key: 'recording', label: 'Recording', icon: CirclePlay },
  { key: 'event', label: 'Event page', icon: ExternalLink },
  { key: 'slides', label: 'Slides', icon: Presentation },
  { key: 'demo', label: 'Demo', icon: MonitorPlay },
  { key: 'github', label: 'GitHub', icon: CodeXml },
]

/** What the thumbnail link opens, described for screen readers. */
const thumbnailTargets: Partial<Record<keyof EventResources, string>> = {
  recording: 'watch the recording',
  event: 'open the event page',
  slides: 'view the slides',
  demo: 'open the demo',
  github: 'view the code on GitHub',
}

/** Shown in place of a thumbnail, so rows without an image keep the same layout. */
const placeholderIcons: Record<EventType, LucideIcon> = {
  'Conference Talk': Mic,
  'Meetup Talk': Mic,
  Workshop: Presentation,
  Webinar: MonitorPlay,
  Video: MonitorPlay,
}

const thumbFrame =
  'border-border rounded-control aspect-video w-full max-w-xs overflow-hidden border sm:max-w-none sm:self-center'

/**
 * One event: date on the left, details and resources in the centre, thumbnail on the right.
 * Below `sm` everything stacks: date, title, details, resources, thumbnail.
 * The event type isn't shown; it only picks the fallback icon.
 */
export default function EventRow({ item }: { item: SiteEvent }) {
  const { event, type, topic, date, resources, thumbnail } = item
  const links = resourceLinks.flatMap((link) => {
    const url = resources?.[link.key]
    return url ? [{ ...link, url }] : []
  })
  const primary = links[0]
  const Placeholder = placeholderIcons[type]

  return (
    <li className="border-border/70 grid gap-2.5 border-b py-5 last:border-b-0 sm:grid-cols-[7rem_minmax(0,1fr)_8rem] sm:gap-6 lg:grid-cols-[8rem_minmax(0,1fr)_10rem]">
      {/* Date */}
      <div className="sm:pt-0.5">
        <time dateTime={date} className="text-fg text-sm font-semibold tabular-nums">
          {formatEventDate(date)}
        </time>
      </div>

      {/* Details and resources */}
      <div className="min-w-0">
        <h3 className="text-fg text-lg leading-snug font-semibold">{topic}</h3>
        <p className="text-muted mt-1 text-sm">{event}</p>
        {links.length > 0 && (
          <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
            {links.map(({ key, label, icon: Icon, url }) => (
              <li key={key}>
                <Link
                  href={url}
                  className="text-accent hover:text-accent-hover inline-flex items-center gap-1.5 font-medium underline-offset-4 transition-colors hover:underline"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  {label}
                  <span className="sr-only">
                    {` for ${topic}`}
                    {url.startsWith('/') ? '' : ' (opens in a new tab)'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Thumbnail (or a placeholder of the same size from sm up) */}
      {thumbnail && primary ? (
        <Link
          href={primary.url}
          className={`${thumbFrame} hover:border-accent/60 group mt-1 block transition-colors sm:mt-0`}
        >
          <Image
            src={thumbnail.src}
            alt={thumbnail.alt}
            width={320}
            height={180}
            loading="lazy"
            className="h-full w-full object-cover transition-opacity group-hover:opacity-90"
          />
          <span className="sr-only">
            {` – ${thumbnailTargets[primary.key]} for ${topic}`}
            {primary.url.startsWith('/') ? '' : ' (opens in a new tab)'}
          </span>
        </Link>
      ) : thumbnail ? (
        <div className={`${thumbFrame} mt-1 sm:mt-0`}>
          <Image
            src={thumbnail.src}
            alt={thumbnail.alt}
            width={320}
            height={180}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className={`${thumbFrame} from-accent/15 via-accent/5 to-surface text-accent hidden items-center justify-center bg-gradient-to-br sm:flex`}
        >
          <Placeholder className="h-6 w-6" strokeWidth={1.75} />
        </div>
      )}
    </li>
  )
}
