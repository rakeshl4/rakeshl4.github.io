import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
  isLink?: boolean // Render as a Link (default) or a plain span
}

const tagClassName =
  'bg-surface text-muted border-border rounded-control inline-block border px-2 py-0.5 text-xs font-medium transition-colors'

const Tag = ({ text, isLink = true }: Props) => {
  const label = text.split(' ').join('-')

  if (!isLink) {
    return <span className={tagClassName}>{label}</span>
  }

  return (
    <Link
      href={`/tags/${slug(text)}`}
      className={`${tagClassName} hover:border-accent/50 hover:text-accent`}
    >
      {label}
    </Link>
  )
}

export default Tag
