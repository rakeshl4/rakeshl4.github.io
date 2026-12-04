import { Github } from './social-icons/icons'
import Link from './Link'

/** ["owner", "repo"] from a GitHub URL, or null if it isn't one. */
function repoParts(url: string): [string, string] | null {
  const match = url.match(/github\.com\/([^/]+)\/([^/#?]+)/)
  return match ? [match[1], match[2].replace(/\.git$/, '')] : null
}

/** Understated callout linking to the repository that holds a post's working code. */
export default function SourceCodeCallout({ href }: { href: string }) {
  const parts = repoParts(href)
  return (
    <aside
      aria-label="Source code"
      className="border-border bg-surface rounded-card flex items-start gap-3 border p-4 sm:gap-4"
    >
      <Github className="text-fg mt-0.5 h-5 w-5 shrink-0 fill-current" aria-hidden="true" />
      <div className="min-w-0 flex-1 text-sm">
        <p className="text-fg font-medium">Source code</p>
        <p className="mt-0.5">
          {/* Break after the slash first; anywhere else only if a segment alone is too long. */}
          <Link
            href={href}
            className="text-accent hover:text-accent-hover font-mono text-[0.8125rem] font-medium [overflow-wrap:anywhere] underline-offset-4 transition-colors hover:underline"
          >
            {parts ? (
              <>
                {parts[0]}/<wbr />
                {parts[1]}
              </>
            ) : (
              href
            )}
            <span className="sr-only"> (opens in a new tab)</span>
          </Link>
        </p>
      </div>
    </aside>
  )
}
