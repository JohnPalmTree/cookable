const DAY = 86_400_000

export const TIME_ZONE_COOKIE = 'tz'
export const DEFAULT_TIME_ZONE = 'America/New_York'

// '2026-11-20' -> a whole-day count. Using Date.UTC on the parts means
// time zones and daylight saving can never shift the answer.
function dayNumber(date: string): number {
  const [y, m, d] = date.split('-').map(Number)
  return Date.UTC(y, m - 1, d) / DAY
}

// Today's date as 'YYYY-MM-DD' in the given time zone.
export function todayIn(timeZone: string, now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function daysUntil(date: string, today: string): number {
  return dayNumber(date) - dayNumber(today)
}

export type ExpiryStatus = 'none' | 'expired' | 'today' | 'soon' | 'ok'

export function expiryStatus(date: string | null, today: string, soonDays = 3): ExpiryStatus {
  if (!date) return 'none'
  const days = daysUntil(date, today)
  if (days < 0) return 'expired'
  if (days === 0) return 'today'
  if (days <= soonDays) return 'soon'
  return 'ok'
}

export function parseTimeZone(value: string | null | undefined): string {
  if (!value) return DEFAULT_TIME_ZONE
  try {
    new Intl.DateTimeFormat('en-US', { timeZone: value })
    return value
  } catch {
    return DEFAULT_TIME_ZONE
  }
}
