export type EventType = 'Conference Talk' | 'Meetup Talk' | 'Workshop' | 'Webinar' | 'Video'

export interface EventResources {
  recording?: string
  event?: string
  slides?: string
  demo?: string
  github?: string
}

/**
 * One 16:9 image per event, shown beside the row and linked to the recording or event page.
 * File: public/static/images/events/<event-slug>/thumbnail.jpg, 480×270 JPEG, ~30 KB
 * (the static export doesn't optimise images, so resize before adding).
 */
export interface EventThumbnail {
  /** '/static/images/events/<event-slug>/thumbnail.jpg' */
  src: string
  /** Required description of the image, used as alt text */
  alt: string
}

export interface SiteEvent {
  /** Event or organiser name, e.g. 'Melb.NET Meetup' */
  event: string
  type: EventType
  /** Talk or workshop title */
  topic: string
  /** 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD'. Shown as "Month Year" (or just the year if that's all we know). */
  date: string
  resources?: EventResources
  thumbnail?: EventThumbnail
}

const img = (slug: string) => `/static/images/events/${slug}/thumbnail.jpg`

/**
 * Events shown on /events, grouped by year, newest first. Events with the same date keep
 * the order they have here. Dates come from the event pages; month-only dates are from
 * the LinkedIn or YouTube post date where the event page gives none.
 */
const eventsData: SiteEvent[] = [
  // 2026
  {
    event: 'Melb.NET .NET Conf 2026 Afterparty',
    type: 'Conference Talk',
    topic: 'Building Agentic UI with .NET 11',
    date: '2026-12',
    resources: { recording: 'https://www.youtube.com/watch?v=-iIZ0HK8H10' },
    thumbnail: {
      src: img('melbnet-dotnet-conf-2026-afterparty'),
      alt: 'Title card for "Building agentic UI with .NET 11 and AG-UI" at .NET Conf 2026 Melbourne, hosted by Melb.NET',
    },
  },
  {
    event: 'Microsoft AI Genius 4',
    type: 'Webinar',
    topic: 'Getting Started with Microsoft Agent Framework: Build Practical AI Agents',
    date: '2026-05-13',
    resources: { event: 'https://developer.microsoft.com/en-us/reactor/events/26935/' },
  },
  {
    event: 'AgentCamp Perth',
    type: 'Workshop',
    topic: 'Agents That Remember: Designing Memory-Driven AI Systems',
    date: '2026-05',
    resources: {
      event:
        'https://www.linkedin.com/posts/rakeshl_agentcamp-perth-agentcamp-ugcPost-7456645631919677440-6BoG/',
    },
    thumbnail: {
      src: img('agentcamp-perth-2026'),
      alt: 'AgentCamp Perth workshop: attendees at laptops facing the presenter and a projected slide',
    },
  },
  {
    event: 'Melb.NET Meetup',
    type: 'Meetup Talk',
    topic: 'Practical Introduction to the Microsoft Agent Framework',
    date: '2026-03-10',
    resources: { event: 'https://www.meetup.com/melb-net-meetup/events/313598778/' },
    thumbnail: {
      src: img('melbnet-meetup-2026'),
      alt: 'Melb.NET Meetup banner for "Practical Introduction to Microsoft Agent Framework" with Rakesh Lakshminarayana',
    },
  },
  {
    event: 'DDD Melbourne',
    type: 'Workshop',
    topic: 'From Bots to Brains: Patterns for Building Intelligent AI Agents',
    date: '2026-02',
    resources: {
      event: 'https://www.linkedin.com/feed/update/urn:li:activity:7430860525347045376/',
    },
    thumbnail: {
      src: img('ddd-melbourne-2026'),
      alt: 'Rakesh presenting at DDD Melbourne to a full room of attendees at tables',
    },
  },
  {
    event: 'New Breakpoint S5 Ep7',
    type: 'Video',
    topic: 'Microsoft Agent Framework Explained: Smarter Workflows, Better Tools, Bigger Demo',
    // YouTube publish date (the GitHub README lists this under 2025)
    date: '2026-01',
    resources: { recording: 'https://www.youtube.com/watch?v=kmsArgSWQ4k' },
    thumbnail: {
      src: img('new-breakpoint-s5e7'),
      alt: 'Microsoft Reactor title card for "Microsoft Agent Framework Explained", with host Michelle Sandford and Rakesh Lakshminarayana',
    },
  },
  // 2025
  {
    event: 'DDD By Night',
    type: 'Meetup Talk',
    topic: 'Evolution of AI Agents',
    date: '2025-11-12',
    resources: { event: 'https://www.meetup.com/ddd-melbourne-by-night/events/311769987/' },
    thumbnail: {
      src: img('ddd-by-night-2025'),
      alt: 'DDD By Night event banner with photos of a meetup audience',
    },
  },
  {
    event: 'New Breakpoint S5 Ep4',
    type: 'Video',
    topic: 'Agents, Orchestration & MCP: Peeking Inside the AI Toolkit',
    date: '2025-10',
    resources: { recording: 'https://www.youtube.com/watch?v=AAe_8eIvra0' },
    thumbnail: {
      src: img('new-breakpoint-s5e4'),
      alt: 'Microsoft Reactor title card for New Breakpoint S5 Ep. 4, "Agents, Orchestration & MCP: Peeking Inside the AI Toolkit"',
    },
  },
  {
    event: 'Melb.NET Meetup',
    type: 'Meetup Talk',
    topic: 'Inside the AI Toolbox: Patterns, Tools, and Guardrails for AI Development',
    date: '2025-08-05',
    resources: { event: 'https://www.meetup.com/melb-net-meetup/events/309998377/' },
    thumbnail: {
      src: img('melbnet-meetup-2025'),
      alt: 'Melb.NET Meetup banner for "Inside the AI Toolbox: Patterns, Tools, and Guardrails" with Rakesh Lakshminarayana',
    },
  },
  {
    event: 'AgentCon 2025',
    type: 'Conference Talk',
    topic: 'From Bots to Brains: Patterns for Building Intelligent AI Agents',
    date: '2025-06-20',
    resources: {
      event:
        'https://www.linkedin.com/posts/rakeshl_exciting-news-i-am-speaking-at-agentconf-activity-7335443449044717574-a6ft',
    },
    thumbnail: {
      src: img('agentcon-perth-2025'),
      alt: 'AgentCon 2025 Perth speaker card for "From Bots to Brains: Patterns for Building Intelligent AI Agents"',
    },
  },
  {
    event: 'App-in-a-Day Workshop',
    type: 'Workshop',
    topic: 'Building Intelligent Applications with the Right AI Tools',
    date: '2025-03',
    resources: {
      event:
        'https://www.linkedin.com/posts/rakeshl_it-was-an-absolute-pleasure-co-hosting-activity-7312437841798541312-MmWb',
    },
    thumbnail: {
      src: img('app-in-a-day-2025'),
      alt: 'Group photo of App-in-a-Day workshop attendees and hosts at the Microsoft office',
    },
  },
  {
    event: 'GitHub Copilot Hands-on Workshop',
    type: 'Workshop',
    topic: 'AI-Assisted Coding with GitHub Copilot',
    date: '2025-03',
    resources: { event: 'https://www.linkedin.com/posts/activity-7308242420998053888-MDjY' },
  },
]

export default eventsData
