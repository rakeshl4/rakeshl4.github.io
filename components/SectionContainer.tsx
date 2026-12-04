import { ReactNode } from 'react'

interface Props {
  children: ReactNode
  className?: string
}

/** The single page container: shared max width and horizontal padding for header, main and footer. */
export default function SectionContainer({ children, className = '' }: Props) {
  return (
    <div className={`mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
  )
}
