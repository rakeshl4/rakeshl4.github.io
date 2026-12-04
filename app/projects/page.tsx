import projectsData from '@/data/projectsData'
import { ProjectCard } from '@/components/Card'
import EmptyState from '@/components/EmptyState'
import PageHeader from '@/components/PageHeader'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({
  title: 'Projects',
  description: 'Open-source projects, samples and tools.',
})

export default function Projects() {
  return (
    <>
      <PageHeader title="Projects" intro="Open-source projects, samples and tools." />
      <div className="pb-8">
        {projectsData.length === 0 ? (
          <EmptyState title="Projects are coming soon.">
            In the meantime, the articles include working samples you can try.
          </EmptyState>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2">
            {projectsData.map((project) => (
              <li key={project.title}>
                <ProjectCard {...project} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}
