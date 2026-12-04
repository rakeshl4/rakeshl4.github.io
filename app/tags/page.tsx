import Link from '@/components/Link'
import PageHeader from '@/components/PageHeader'
import { slug } from 'github-slugger'
import tagData from 'app/tag-data.json'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Topics', description: 'Things I write about' })

export default async function Page() {
  const tagCounts = tagData as Record<string, number>
  const tagKeys = Object.keys(tagCounts)
  const sortedTags = tagKeys.sort((a, b) => tagCounts[b] - tagCounts[a])
  return (
    <>
      <PageHeader title="Topics" intro="Browse articles by the topics they cover." />
      <ul className="flex flex-wrap gap-3 pb-16">
        {tagKeys.length === 0 && <li className="text-muted">No topics yet.</li>}
        {sortedTags.map((t) => (
          <li key={t}>
            <Link
              href={`/tags/${slug(t)}`}
              className="border-border bg-surface text-fg hover:border-accent hover:text-accent rounded-control inline-flex items-center gap-2 border px-3 py-1.5 text-sm font-medium transition-colors"
              aria-label={`View ${tagCounts[t]} articles tagged ${t}`}
            >
              {t.split('-').join(' ')}
              <span className="text-muted text-xs tabular-nums">{tagCounts[t]}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
