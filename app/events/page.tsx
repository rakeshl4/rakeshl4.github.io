import eventsData from '@/data/eventsData'
import EventRow from '@/components/EventRow'
import EmptyState from '@/components/EmptyState'
import PageHeader from '@/components/PageHeader'
import { compareEventDates, groupByYear } from 'lib/eventDates'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Events',
  // Search/social description only; the page itself shows no intro line.
  description: 'Talks, workshops and community sessions on AI agents, .NET and Azure.',
})

/** Fails the build if a thumbnail has no description (it is the image's alt text). */
function assertThumbnailAltText() {
  for (const e of eventsData) {
    if (e.thumbnail && !e.thumbnail.alt.trim()) {
      throw new Error(`Event "${e.event}: ${e.topic}" has a thumbnail with no alt text`)
    }
  }
}

export default function Events() {
  assertThumbnailAltText()
  // Newest first; events with equal dates keep their data-file order (stable sort).
  const years = groupByYear([...eventsData].sort((a, b) => compareEventDates(b.date, a.date)))

  return (
    <>
      <PageHeader title="Events" />
      <div className="space-y-10 pb-8">
        {years.length === 0 ? (
          <EmptyState title="Events are coming soon.">
            In the meantime, the articles cover the same topics in depth.
          </EmptyState>
        ) : (
          years.map(({ year, items }) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2
                id={`year-${year}`}
                className="text-fg flex items-center gap-4 text-xl font-bold tracking-tight tabular-nums"
              >
                <span>{year}</span>
                <span className="bg-border h-px flex-1" aria-hidden="true" />
              </h2>
              <ol>
                {items.map((item) => (
                  <EventRow key={`${item.date}-${item.event}-${item.topic}`} item={item} />
                ))}
              </ol>
            </section>
          ))
        )}
      </div>
    </>
  )
}
