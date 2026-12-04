import Link from 'next/link'
import { slug } from 'github-slugger'
interface Props {
  text: string
  isLink?: boolean // Render as a Link (default) or a plain span
}

// Filled chip: 16px line + 8px padding + 2px border = 26px, above the 24px target size.
// The border gives definition on white cards in light mode; dark mode relies on the fill.
const tagClassName =
  'bg-surface text-muted-strong border-border rounded-control inline-flex items-center border px-2.5 py-1 text-xs leading-4 font-medium transition-colors dark:border-transparent'

const Tag = ({ text, isLink = true }: Props) => {
  const label = text.split(' ').join('-')

  if (!isLink) {
    return <span className={tagClassName}>{label}</span>
  }

  return (
    <Link
      href={`/tags/${slug(text)}`}
      className={`${tagClassName} hover:bg-accent-subtle hover:text-accent hover:border-accent/30 focus-visible:bg-accent-subtle focus-visible:text-accent`}
    >
      {label}
    </Link>
  )
}

export default Tag
