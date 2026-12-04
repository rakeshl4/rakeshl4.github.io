import { ReactNode } from 'react'

interface Props {
  title: ReactNode
  intro?: ReactNode
  children?: ReactNode
}

/** Standard page heading block: title, optional intro line, optional extra content. */
export default function PageHeader({ title, intro, children }: Props) {
  return (
    <header className="pt-10 pb-8 sm:pt-12">
      <h1 className="bt-page-title">{title}</h1>
      {intro && <p className="bt-page-intro">{intro}</p>}
      {children}
    </header>
  )
}
