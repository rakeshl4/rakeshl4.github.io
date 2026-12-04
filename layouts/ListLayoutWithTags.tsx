'use client'

import { usePathname } from 'next/navigation'
import { slug } from 'github-slugger'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog } from 'contentlayer/generated'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import Link from '@/components/Link'
import { ArticleCard } from '@/components/Card'
import PageHeader from '@/components/PageHeader'
import Button from '@/components/ui/Button'
import tagData from 'app/tag-data.json'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname
    .replace(/^\//, '') // Remove leading slash
    .replace(/\/page\/\d+\/?$/, '') // Remove any trailing /page
    .replace(/\/$/, '') // Remove trailing slash
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav aria-label="Pagination" className="flex items-center justify-between pt-8">
      {prevPage ? (
        <Button
          variant="secondary"
          size="sm"
          href={currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </Button>
      ) : (
        <Button variant="secondary" size="sm" disabled>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Previous
        </Button>
      )}
      <span className="text-muted text-sm">
        Page {currentPage} of {totalPages}
      </span>
      {nextPage ? (
        <Button variant="secondary" size="sm" href={`/${basePath}/page/${currentPage + 1}`}>
          Next
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      ) : (
        <Button variant="secondary" size="sm" disabled>
          Next
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Button>
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const pathname = usePathname()
  const tagCounts = tagData as Record<string, number>
  const sortedTags = Object.keys(tagCounts).sort((a, b) => tagCounts[b] - tagCounts[a])
  const currentTag = pathname.startsWith('/tags/') ? decodeURI(pathname.split('/')[2]) : null
  const onAllArticles = pathname.startsWith('/posts')

  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  const sidebarLink = (active: boolean) =>
    `rounded-control flex items-center justify-between gap-2 px-3 py-1.5 text-sm transition-colors ${
      active ? 'bg-accent-subtle text-accent font-medium' : 'text-muted hover:text-fg hover:bg-bg'
    }`

  return (
    <>
      <PageHeader title={title} />
      <div className="flex gap-10">
        <aside className="hidden w-60 shrink-0 lg:block">
          <nav
            aria-label="Topics"
            className="border-border bg-surface rounded-card sticky top-24 max-h-[calc(100vh-8rem)] overflow-auto border p-3"
          >
            <Link
              href="/posts"
              aria-current={onAllArticles ? 'page' : undefined}
              className={sidebarLink(onAllArticles)}
            >
              All articles
            </Link>
            <p className="text-muted mt-4 mb-1 px-3 text-xs font-semibold tracking-wide uppercase">
              Topics
            </p>
            <ul>
              {sortedTags.map((t) => {
                const active = currentTag === slug(t)
                return (
                  <li key={t}>
                    <Link
                      href={`/tags/${slug(t)}`}
                      aria-current={active ? 'page' : undefined}
                      aria-label={`${t.split('-').join(' ')}, ${tagCounts[t]} articles`}
                      className={sidebarLink(active)}
                    >
                      <span>{t.split('-').join(' ')}</span>
                      <span className="text-xs tabular-nums">{tagCounts[t]}</span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        </aside>
        <div className="min-w-0 flex-1">
          {displayPosts.length === 0 && <p className="text-muted">No articles found.</p>}
          <ul className="flex flex-col gap-5">
            {displayPosts.map((post) => (
              <li key={post.path}>
                <ArticleCard
                  title={post.title}
                  href={`/${post.path}`}
                  date={post.date}
                  summary={post.summary}
                  tags={post.tags}
                />
              </li>
            ))}
          </ul>
          {pagination && pagination.totalPages > 1 && (
            <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
          )}
        </div>
      </div>
    </>
  )
}
