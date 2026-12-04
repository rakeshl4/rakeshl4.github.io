import { ArrowRight } from 'lucide-react'
import { ArticleCard } from '@/components/Card'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/ui/Button'

const MAX_DISPLAY = 5

export default function Home({ posts }) {
  return (
    <>
      <PageHeader title="Latest articles" />
      {!posts.length && <p className="text-muted">No articles yet.</p>}
      <ul className="flex flex-col gap-5">
        {posts.slice(0, MAX_DISPLAY).map((post) => {
          const { slug, date, title, summary, tags } = post
          return (
            <li key={slug}>
              <ArticleCard
                title={title}
                href={`/posts/${slug}`}
                date={date}
                summary={summary}
                tags={tags}
              />
            </li>
          )
        })}
      </ul>
      {posts.length > MAX_DISPLAY && (
        <div className="flex justify-end pt-8">
          <Button href="/posts" variant="secondary">
            All articles
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      )}
    </>
  )
}
