/**
 * Date helpers for events with partial dates: 'YYYY', 'YYYY-MM' or 'YYYY-MM-DD'.
 * All functions are pure and work in UTC, so they are easy to check from a one-liner.
 */

export type EventDatePrecision = 'year' | 'month' | 'day'

export interface ParsedEventDate {
  year: number
  month?: number // 1–12
  day?: number // 1–31
  precision: EventDatePrecision
}

const EVENT_DATE = /^(\d{4})(?:-(\d{2})(?:-(\d{2}))?)?$/

/** Parses an event date. Throws on malformed or impossible values so a bad date fails the build. */
export function parseEventDate(date: string): ParsedEventDate {
  const match = EVENT_DATE.exec(date)
  if (!match) throw new Error(`Invalid event date "${date}": use YYYY, YYYY-MM or YYYY-MM-DD`)
  const year = Number(match[1])
  if (match[2] === undefined) return { year, precision: 'year' }
  const month = Number(match[2])
  if (month < 1 || month > 12) throw new Error(`Invalid month in event date "${date}"`)
  if (match[3] === undefined) return { year, month, precision: 'month' }
  const day = Number(match[3])
  const daysInMonth = new Date(Date.UTC(year, month, 0)).getUTCDate()
  if (day < 1 || day > daysInMonth) throw new Error(`Invalid day in event date "${date}"`)
  return { year, month, day, precision: 'day' }
}

/**
 * Formats a date for display as "Month Year" ("March 2026"), or just "2025" for a year-only date.
 * Day-precision dates also show as "Month Year"; the exact day stays in the <time dateTime>.
 */
export function formatEventDate(date: string, locale = 'en-AU'): string {
  const { year, month } = parseEventDate(date)
  if (month === undefined) return String(year)
  return new Intl.DateTimeFormat(locale, {
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(Date.UTC(year, month - 1, 1)))
}

function startOf(date: string): number {
  const { year, month, day } = parseEventDate(date)
  return Date.UTC(year, (month ?? 1) - 1, day ?? 1)
}

/** Ascending order by the earliest instant of each date's period. Use reversed for newest first. */
export function compareEventDates(a: string, b: string): number {
  return startOf(a) - startOf(b)
}

/** Splits an already-sorted list into consecutive runs by year, keeping the order. */
export function groupByYear<T extends { date: string }>(
  items: T[]
): { year: number; items: T[] }[] {
  const groups: { year: number; items: T[] }[] = []
  for (const item of items) {
    const { year } = parseEventDate(item.date)
    const last = groups[groups.length - 1]
    if (last && last.year === year) last.items.push(item)
    else groups.push({ year, items: [item] })
  }
  return groups
}
