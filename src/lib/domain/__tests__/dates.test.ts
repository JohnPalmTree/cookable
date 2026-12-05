import { describe, it, expect } from 'vitest'
import { daysUntil, expiryStatus, todayIn } from '@/lib/domain/dates'
import { parseTimeZone, DEFAULT_TIME_ZONE } from '@/lib/domain/dates'

const today = '2026-11-20'

describe('todayIn', () => {
  it('gives the date in the requested time zone', () => {
    const nineAtNightInNewYork = new Date('2026-11-21T02:00:00Z')
    expect(todayIn('America/New_York', nineAtNightInNewYork)).toBe('2026-11-20')
    expect(todayIn('UTC', nineAtNightInNewYork)).toBe('2026-11-21')
  })
})

describe('daysUntil', () => {
  it('counts tomorrow as 1', () => {
    expect(daysUntil('2026-11-21', today)).toBe(1)
  })

  it('counts yesterday as -1', () => {
    expect(daysUntil('2026-11-19', today)).toBe(-1)
  })

  it('counts across a month end', () => {
    expect(daysUntil('2026-12-01', '2026-11-30')).toBe(1)
  })

  it('is not thrown off by the end of daylight saving', () => {
    expect(daysUntil('2026-11-02', '2026-11-01')).toBe(1)
  })
})

describe('expiryStatus (#7)', () => {
  it('treats an item expiring today as today, not expired', () => {
    expect(expiryStatus('2026-11-20', today)).toBe('today')
  })

  it('treats yesterday as expired', () => {
    expect(expiryStatus('2026-11-19', today)).toBe('expired')
  })

  it('treats up to 3 days out as soon', () => {
    expect(expiryStatus('2026-11-23', today)).toBe('soon')
  })

  it('treats 4 or more days out as ok', () => {
    expect(expiryStatus('2026-11-24', today)).toBe('ok')
  })

  it('has no status without a date', () => {
    expect(expiryStatus(null, today)).toBe('none')
  })
})

describe('parseTimeZone', () => {
  it('keeps a real time zone', () => {
    expect(parseTimeZone('Asia/Tokyo')).toBe('Asia/Tokyo')
  })

  it('falls back for a made-up zone', () => {
    expect(parseTimeZone('Mars/Olympus')).toBe(DEFAULT_TIME_ZONE)
  })

  it('falls back when there is no cookie', () => {
    expect(parseTimeZone(undefined)).toBe(DEFAULT_TIME_ZONE)
  })
})
