'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { TIME_ZONE_COOKIE } from '@/lib/domain/dates'

export default function TimeZoneCookie({ current }: { current: string | undefined }) {
  const router = useRouter()

  useEffect(() => {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    if (zone && zone !== current) {
      document.cookie = `${TIME_ZONE_COOKIE}=${zone}; path=/; max-age=31536000; samesite=lax`
      router.refresh()
    }
  }, [current, router])

  return null
}
