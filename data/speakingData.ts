export interface Talk {
  title: string
  event: string
  /** ISO date, 'YYYY-MM-DD' */
  date: string
  location?: string
  description?: string
  links?: {
    slides?: string
    recording?: string
    event?: string
  }
}

/**
 * Talks shown on /speaking (newest first; order here doesn't matter).
 * Example entry:
 * {
 *   title: 'Building agents with Microsoft Agent Framework',
 *   event: 'Global AI Bootcamp',
 *   date: '2026-03-14',
 *   location: 'Melbourne',
 *   links: { slides: 'https://…', recording: 'https://…' },
 * },
 */
const speakingData: Talk[] = []

export default speakingData
