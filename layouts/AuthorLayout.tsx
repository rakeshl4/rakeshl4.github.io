import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, bluesky, linkedin, github } = content

  return (
    <>
      <div className="relative">
        {/* About header removed */}
        <div className="items-start space-y-8 pt-8 xl:grid xl:grid-cols-12 xl:space-y-0 xl:gap-x-8">
          {/* Profile Card */}
          <div className="border-border bg-surface rounded-card flex flex-col items-center justify-center border p-6 pt-8 text-center xl:col-span-3">
            <div className="relative flex w-full justify-center">
              {avatar && (
                <Image
                  src={avatar}
                  alt="avatar"
                  width={128}
                  height={128}
                  className="h-32 w-32 rounded-full object-cover"
                />
              )}
            </div>
            <h3 className="text-fg w-full pt-4 pb-1 text-center text-xl leading-8 font-bold tracking-tight">
              {name}
            </h3>
            <div className="text-fg w-full text-center text-sm font-medium">{occupation}</div>
            <div className="text-muted w-full text-center text-sm">{company}</div>
            <div className="flex w-full items-center justify-center space-x-3 pt-6">
              {email && <SocialIcon kind="mail" href={`mailto:${email}`} size={5} />}
              {github && <SocialIcon kind="github" href={github} size={5} />}
              {linkedin && <SocialIcon kind="linkedin" href={linkedin} size={5} />}
              {twitter && <SocialIcon kind="x" href={twitter} size={5} />}
              {bluesky && <SocialIcon kind="bluesky" href={bluesky} size={5} />}
            </div>
          </div>
          {/* Content */}
          <div className="prose dark:prose-invert max-w-none xl:col-span-9">{children}</div>
        </div>
      </div>
    </>
  )
}
