export interface NavLink {
  href: string
  title: string
}

/** Primary navigation. The footer reuses this list (minus Home) for its section links. */
const headerNavLinks: NavLink[] = [
  { href: '/', title: 'Home' },
  { href: '/posts', title: 'Blog' },
  // Topics tab removed: the Blog page's sidebar already lists topics. /tags/<tag> pages still exist.
  // Hidden for now; pages still build at /speaking and /projects.
  // { href: '/speaking', title: 'Speaking' },
  // { href: '/projects', title: 'Projects' },
  { href: '/about', title: 'About' },
]

export default headerNavLinks
