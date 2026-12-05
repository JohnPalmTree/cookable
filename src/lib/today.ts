import { cookies } from 'next/headers'
import { parseTimeZone, TIME_ZONE_COOKIE, todayIn } from '@/lib/domain/dates'

export async function getToday(): Promise<string> {
  const zone = parseTimeZone((await cookies()).get(TIME_ZONE_COOKIE)?.value)
  return todayIn(zone)
}
