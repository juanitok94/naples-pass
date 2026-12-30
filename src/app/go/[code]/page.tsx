// Visit-counting links. Each code is a copy of the home page at its own address,
// so Vercel Web Analytics counts it by path (the free plan does not count UTM tags).
import type { Metadata } from 'next'
import Home from '@/app/page'
import SampleGreeting from '@/components/SampleGreeting'

const CODES = [
  'mail-inn', 'email-inn', 'ig-inn',
  'mail-olde', 'ig-olde',
  'mail-aielli', 'email-aielli',
  'mail-bay', 'email-bay', 'ig-bay',
  'mail-escalante', 'email-escalante', 'ig-escalante',
  'mail-laplaya', 'ig-laplaya',
]

export const dynamicParams = false

export function generateStaticParams() {
  return CODES.map((code) => ({ code }))
}

export const metadata: Metadata = { robots: { index: false } }

export default function Tracked() {
  return (
    <>
      <Home />
      <SampleGreeting />
    </>
  )
}
