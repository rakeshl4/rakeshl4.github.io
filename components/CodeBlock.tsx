'use client'

import { ReactNode, useRef, useState } from 'react'
import { Check, Copy } from 'lucide-react'

/**
 * Code block with a copy button. Replaces pliny's Pre, whose button only exists while the
 * mouse is over the block: this one is always in the DOM, so keyboard and touch users can
 * reach it. It is shown on hover and focus, and always on devices without hover.
 */
export default function CodeBlock({ children }: { children?: ReactNode }) {
  const preRef = useRef<HTMLPreElement>(null)
  const [copied, setCopied] = useState(false)

  const onCopy = async () => {
    const text = preRef.current?.textContent ?? ''
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard unavailable (e.g. insecure context): leave the button as it was.
    }
  }

  const Icon = copied ? Check : Copy
  return (
    <div className="group/code relative">
      <button
        type="button"
        onClick={onCopy}
        aria-label={copied ? 'Copied' : 'Copy code'}
        className="rounded-control absolute top-2 right-2 z-10 inline-flex h-8 w-8 items-center justify-center border border-white/15 bg-zinc-800/80 text-zinc-300 opacity-0 transition group-hover/code:opacity-100 hover:text-white focus-visible:opacity-100 [@media(hover:none)]:opacity-100"
      >
        <Icon className={`h-4 w-4 ${copied ? 'text-emerald-400' : ''}`} aria-hidden="true" />
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? 'Code copied to clipboard' : ''}
      </span>
      <pre ref={preRef}>{children}</pre>
    </div>
  )
}
