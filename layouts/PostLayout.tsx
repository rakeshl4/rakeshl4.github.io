import { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { CoreContent } from 'pliny/utils/contentlayer'
import type { Blog, Authors } from 'contentlayer/generated'
import Comments from '@/components/Comments'
import Link from '@/components/Link'
import PageTitle from '@/components/PageTitle'
import SectionContainer from '@/components/SectionContainer'
import Image from '@/components/Image'
import Tag from '@/components/Tag'
import SourceCodeCallout from '@/components/SourceCodeCallout'
import siteMetadata from '@/data/siteMetadata'
import ScrollTopAndComment from '@/components/ScrollTopAndComment'

const editUrl = (path) => `${siteMetadata.siteRepo}/blob/main/data/${path}`
const discussUrl = (path) =>
  `https://mobile.twitter.com/search?q=${encodeURIComponent(`${siteMetadata.siteUrl}/${path}`)}`

const postDateTemplate: Intl.DateTimeFormatOptions = {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
}

interface LayoutProps {
  content: CoreContent<Blog>
  authorDetails: CoreContent<Authors>[]
  next?: { path: string; title: string }
  prev?: { path: string; title: string }
  children: ReactNode
}

export default function PostLayout({ content, authorDetails, next, prev, children }: LayoutProps) {
  const { path, date, title, tags, sourceRepo } = content
  const basePath = path.split('/')[0]

  return (
    <SectionContainer>
      <ScrollTopAndComment />
      <article>
        <div className="divide-border divide-y">
          <header className="pt-6 pb-8">
            <Link
              href={`/${basePath}`}
              className="text-accent hover:text-accent-hover group/back inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform group-hover/back:-translate-x-0.5"
                aria-hidden="true"
              />
              All posts
            </Link>
            <div className="mt-6">
              <div className="mx-auto max-w-3xl text-center">
                <PageTitle>{title}</PageTitle>
                <p className="text-muted mt-3 text-sm">
                  <time dateTime={date}>
                    {new Date(date).toLocaleDateString(siteMetadata.locale, postDateTemplate)}
                  </time>
                </p>
                {tags && tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap justify-center gap-1.5">
                    {tags.map((tag) => (
                      <Tag key={tag} text={tag} />
                    ))}
                  </div>
                )}
              </div>
              {sourceRepo && (
                <div className="mt-6">
                  <SourceCodeCallout href={sourceRepo} />
                </div>
              )}
            </div>
          </header>
          <div className="prose dark:prose-invert bt-article max-w-none pt-8 pb-8">{children}</div>
        </div>
      </article>
    </SectionContainer>
  )
}
