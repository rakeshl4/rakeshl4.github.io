import speakingData from '@/data/speakingData'
import { SpeakingCard } from '@/components/Card'
import EmptyState from '@/components/EmptyState'
import PageHeader from '@/components/PageHeader'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Speaking',
  description: 'Talks and sessions on AI agents, AI engineering and Azure.',
})

export default function Speaking() {
  const talks = [...speakingData].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <PageHeader
        title="Speaking"
        intro="Talks and sessions on AI agents, AI engineering and Azure."
      />
      <div className="pb-8">
        {talks.length === 0 ? (
          <EmptyState title="Talks are coming soon.">
            In the meantime, the articles cover the same topics in depth.
          </EmptyState>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {talks.map((talk) => (
              <li key={`${talk.date}-${talk.title}`}>
                <SpeakingCard talk={talk} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
