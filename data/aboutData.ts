import { Bot, Megaphone, Network, Users, type LucideIcon } from 'lucide-react'

export interface FocusArea {
  title: string
  description: string
  icon: LucideIcon
  /** Optional link, e.g. to the Events page */
  href?: string
  linkLabel?: string
}

/** "What I Do" tiles on /about, shown in this order. */
export const whatIDo: FocusArea[] = [
  {
    title: 'AI & Agent Engineering',
    description:
      'Designing and building AI agents and LLM-powered applications with Microsoft Agent Framework, Semantic Kernel and Azure AI.',
    icon: Bot,
  },
  {
    title: 'Software & Cloud Architecture',
    description:
      'Over 20 years shaping .NET systems and designing scalable, reliable solutions on Azure.',
    icon: Network,
  },
  {
    title: 'Technical Leadership',
    description:
      'Mentoring teams, setting technical direction and turning AI strategy into working software.',
    icon: Users,
  },
  {
    title: 'Speaking & Knowledge Sharing',
    description: 'Talks and workshops at Melb.NET, DDD Melbourne, AgentCamp and Microsoft Reactor.',
    icon: Megaphone,
    href: '/events',
    linkLabel: 'See talks and events',
  },
]

/** "About BinaryTrails" paragraphs on /about (three at most). */
export const aboutBinaryTrails: string[] = [
  'I started BinaryTrails to write down what actually works when building with AI, beyond the demos.',
  'The articles explore AI agents, LLM applications, .NET and Azure: the frameworks, the patterns and the trade-offs that show up once something has to run for real.',
  'Expect practical, code-first walkthroughs, each with working source code you can run and adapt.',
]
