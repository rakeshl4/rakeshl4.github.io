import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'
import TextLink from '@/components/ui/TextLink'
import { aboutBinaryTrails, whatIDo } from '@/data/aboutData'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

/** About page: Profile Hero, What I Do, About BinaryTrails, in that order. */
export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, email, linkedin, github } = content

  return (
    <div className="space-y-12 pt-10 pb-8 sm:space-y-16 sm:pt-12">
      {/* Profile hero */}
      <section className="flex flex-col items-center gap-6 text-center sm:flex-row sm:items-start sm:gap-10 sm:text-left">
        {avatar && (
          <Image
            src={avatar}
            alt={name}
            width={176}
            height={176}
            className="h-44 w-44 shrink-0 rounded-full object-cover"
            priority
          />
        )}
        <div className="min-w-0 flex-1">
          <h1 className="bt-page-title">{name}</h1>
          {occupation && <p className="text-accent mt-2 text-lg font-medium">{occupation}</p>}
          <div className="prose dark:prose-invert mt-4 max-w-none text-left">{children}</div>
          <div className="mt-4 flex items-center justify-center gap-1 sm:-ml-2 sm:justify-start">
            {github && <SocialIcon kind="github" href={github} size={5} />}
            {linkedin && <SocialIcon kind="linkedin" href={linkedin} size={5} />}
            {email && <SocialIcon kind="mail" href={`mailto:${email}`} size={5} />}
          </div>
        </div>
      </section>

      {/* What I Do */}
      <section aria-labelledby="what-i-do">
        <h2 id="what-i-do" className="text-fg text-2xl font-bold tracking-tight">
          What I Do
        </h2>
        <ul className="mt-6 grid gap-5 sm:grid-cols-2">
          {whatIDo.map(({ title, description, icon: Icon, href, linkLabel }) => (
            <li
              key={title}
              className="bg-surface border-border rounded-card flex flex-col gap-2 border p-5"
            >
              <Icon className="text-accent h-6 w-6" aria-hidden="true" />
              <h3 className="text-fg text-lg font-semibold">{title}</h3>
              <p className="text-muted">{description}</p>
              {href && (
                <TextLink href={href} className="mt-auto pt-1 text-sm">
                  {linkLabel ?? 'Learn more'} →
                </TextLink>
              )}
            </li>
          ))}
        </ul>
      </section>

      {/* About BinaryTrails */}
      <section aria-labelledby="about-binarytrails">
        <h2 id="about-binarytrails" className="text-fg text-2xl font-bold tracking-tight">
          About BinaryTrails
        </h2>
        <div className="text-muted mt-4 max-w-prose space-y-4 text-lg leading-relaxed">
          {aboutBinaryTrails.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <TextLink href="/posts" className="mt-4 inline-block">
          Browse the articles →
        </TextLink>
      </section>
    </div>
  )
}
