export interface NavLink {
  href: string
  title: string
}

/** Primary navigation. The footer reuses this list (minus Home) for its section links. */
const headerNavLinks: NavLink[] = [
  { href: '/', title: 'Home' },
  { href: '/posts', title: 'Blog' },
  { href: '/events', title: 'Events' },
  // Hidden for now; the page still builds at /projects.
  // { href: '/projects', title: 'Projects' },
  { href: '/about', title: 'About' },
]

export default headerNavLinks
