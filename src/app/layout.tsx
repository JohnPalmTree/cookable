import type { Metadata } from 'next'
import { DM_Sans, Fraunces, Lora, Playfair_Display } from 'next/font/google'
import './globals.css'
import { TIME_ZONE_COOKIE } from '@/lib/domain/dates'
import TimeZoneCookie from '@/components/layout/TimeZoneCookie'
import Nav from '@/components/layout/Nav'
import Toast from '@/components/ui/Toast'
import { cookies } from 'next/headers'
import { parseTheme, THEME_COOKIE } from '@/lib/domain/themes'

const dmSans = DM_Sans({ subsets: ['latin'], variable: '--font-dm-sans' })
const lora = Lora({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-lora',
})
const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-fraunces',
  preload: false,
})
const playfair = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600'],
  variable: '--font-playfair',
  preload: false,
})

const fontVariables = [dmSans.variable, lora.variable, fraunces.variable, playfair.variable].join(
  ' ',
)

export const metadata: Metadata = {
  title: 'Cookable',
  description: 'Your digital kitchen',
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies()
  const theme = parseTheme(cookieStore.get(THEME_COOKIE)?.value)
  const timeZone = cookieStore.get(TIME_ZONE_COOKIE)?.value

  return (
    <html lang="en" className={fontVariables} data-theme={theme}>
      <body className="min-h-screen">
        <Nav theme={theme} />
        <main className="max-w-5xl mx-auto px-4 py-8">{children}</main>
        <Toast />
        <TimeZoneCookie current={timeZone} />
      </body>
    </html>
  )
}
