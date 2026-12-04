import { ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import Button from './ui/Button'

interface Props {
  title: string
  children?: ReactNode
}

/** Friendly placeholder for sections without content yet; always offers a way to Articles. */
export default function EmptyState({ title, children }: Props) {
  return (
    <div className="border-border bg-surface rounded-card flex flex-col items-start gap-3 border border-dashed p-8">
      <p className="text-fg text-lg font-semibold">{title}</p>
      {children && <p className="text-muted">{children}</p>}
      <Button href="/posts" variant="secondary" className="mt-2">
        Browse articles
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </div>
  )
}
