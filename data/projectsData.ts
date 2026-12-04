export interface Project {
  title: string
  description: string
  /** Internal path ('/posts/…') or external URL */
  href?: string
  /** 16:9 image under /static/images/ */
  imgSrc?: string
}

/**
 * Projects shown on /projects.
 * Example entry:
 * {
 *   title: 'maf-agent-skills',
 *   description: 'Reusable skills for Microsoft Agent Framework agents.',
 *   href: 'https://github.com/rakeshl4/…',
 * },
 */
const projectsData: Project[] = []

export default projectsData
