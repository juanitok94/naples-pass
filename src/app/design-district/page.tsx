// /src/app/design-district/page.tsx
// Naples Design District: the Curtain Up pre-show walk plus the district's spots.
// Demo page for the Design District pitch. Stops are passportType "district" in shops.json,
// so they stay out of the Fifth Avenue / Third Street passport, map and route lists.
import Link from 'next/link'
import type { Metadata } from 'next'
import shopsData from '@/data/shops.json'

export const metadata: Metadata = {
  title: 'Naples Design District — Curtain Up',
  description:
    'A pre-show walk through the Naples Design District: dinner, a drink and curtain up at Gulfshore Playhouse. Plus the district’s galleries, diner and depot.',
}

type DistrictStop = {
  id: string
  name: string
  address: string
  passportType?: string
  layers?: string[]
  selloColor?: string
  curtainUp?: number
  story?: { headline?: string }
}

const shops = shopsData as DistrictStop[]

const district = shops.filter(s => s.passportType === 'district')

const curtainUp = district
  .filter(s => typeof s.curtainUp === 'number')
  .sort((a, b) => (a.curtainUp ?? 0) - (b.curtainUp ?? 0))

const alsoInDistrict = district.filter(s => typeof s.curtainUp !== 'number')

const kindLabel: Record<string, string> = {
  restaurant: 'Dinner & drinks',
  theater: 'Theater',
  design: 'Galleries & design',
  museum: 'Museum',
}

const walkNote = ['Dinner', 'A drink on the way', 'Curtain up']

export default function DesignDistrictPage() {
  return (
    <main className="min-h-screen bg-[#f5f0e8] text-[#0d1f3c]">

      {/* HEADER */}
      <div className="bg-[#0d1f3c] px-6 py-10 text-center border-b-4 border-[#c9a060]">
        <p className="text-[#c9a060] text-xs tracking-[0.3em] uppercase mb-2 font-mono">
          Naples, Florida
        </p>
        <h1 className="font-serif text-5xl font-black text-[#f5f0e8] leading-none">
          Design
        </h1>
        <h2 className="font-serif text-4xl italic text-[#c9a060] leading-none mt-1">
          District
        </h2>
        <p className="text-[#c9a060] text-sm italic mt-3 opacity-70 leading-relaxed max-w-xs mx-auto">
          Art, design, dinner and a new stage, between Tamiami Trail
          and Goodlette-Frank Road.
        </p>
      </div>

      {/* INTRO */}
      <div className="max-w-2xl mx-auto px-6 pt-10">
        <p className="font-serif text-lg leading-relaxed text-[#0d1f3c]">
          The Design District is Naples&apos; newest neighborhood to walk:
          galleries and showrooms along 10th Street, a diner at the north
          end, the old railroad depot at the south, and Gulfshore Playhouse
          in the middle of it all. Start with the walk built for show nights.
        </p>
      </div>

      {/* CURTAIN UP */}
      <section aria-labelledby="curtain-up" className="max-w-2xl mx-auto px-6 pt-10">
        <div className="flex items-center gap-3 mb-2">
          <h3 id="curtain-up" className="font-serif text-2xl font-bold text-[#0d1f3c]">
            Curtain Up
          </h3>
          <div className="flex-1 border-t border-dashed border-[#1a3560] opacity-30" />
        </div>
        <p className="font-serif italic text-sm text-[#1a3560] opacity-80 mb-6">
          Three stops for a show night. Park once and walk.
        </p>

        {/* Schematic walk line, not to scale */}
        <ol className="relative border-l-2 border-[#c9a060] ml-4">
          {curtainUp.map((shop, i) => (
            <li key={shop.id} className="relative pl-8 pb-8 last:pb-0">
              <span
                className="absolute -left-[19px] top-0 w-9 h-9 rounded-full flex items-center justify-center
                           text-white text-xs font-mono font-bold"
                style={{ backgroundColor: shop.selloColor }}
                aria-hidden="true"
              >
                {shop.curtainUp}
              </span>
              <p className="font-mono text-[10px] tracking-widest uppercase text-[#7d5f24]">
                {walkNote[i] ?? `Stop ${shop.curtainUp}`}
              </p>
              <Link
                href={`/stop/${shop.id}`}
                className="block mt-1 p-4 bg-white/70 border border-[#1a3560]/20 rounded-sm
                           shadow-[0_2px_8px_rgba(13,31,60,0.08)] hover:bg-white/80
                           hover:-translate-y-0.5 transition-all duration-200 group"
              >
                <p className="font-serif font-bold text-lg text-[#0d1f3c]">{shop.name}</p>
                <p className="font-mono text-[11px] text-[#1a3560] opacity-80">{shop.address}</p>
                {shop.story?.headline && (
                  <p className="font-serif italic text-sm text-[#1a3560] mt-2">{shop.story.headline}</p>
                )}
                <span className="font-mono text-[10px] tracking-widest uppercase text-[#1a3560] opacity-60
                                 group-hover:opacity-90 mt-2 inline-block">
                  See the stop ›
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="font-mono text-[10px] text-[#1a3560] opacity-50 mt-4">
          Route shown in walking order, not to scale. Check hours before you go.
        </p>
      </section>

      {/* ALSO IN THE DISTRICT */}
      <section aria-labelledby="also" className="max-w-2xl mx-auto px-6 pt-12 pb-10">
        <div className="flex items-center gap-3 mb-4">
          <h3 id="also" className="font-serif text-2xl font-bold text-[#0d1f3c]">
            Also in the District
          </h3>
          <div className="flex-1 border-t border-dashed border-[#1a3560] opacity-30" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {alsoInDistrict.map(shop => (
            <Link
              key={shop.id}
              href={`/stop/${shop.id}`}
              className="flex items-start gap-3 p-4 bg-white/70 border border-[#1a3560]/20 rounded-sm
                         shadow-[0_2px_8px_rgba(13,31,60,0.08)] hover:bg-white/80 transition-all group"
            >
              <span
                className="mt-1 w-2.5 h-2.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: shop.selloColor }}
                aria-hidden="true"
              />
              <div className="flex-1 min-w-0">
                <p className="font-mono text-[10px] tracking-widest uppercase text-[#7d5f24]">
                  {kindLabel[shop.layers?.[0] ?? ''] ?? 'In the district'}
                </p>
                <p className="font-serif font-bold text-base text-[#0d1f3c]">{shop.name}</p>
                <p className="font-mono text-[11px] text-[#1a3560] opacity-80">{shop.address}</p>
              </div>
              <span className="text-[#1a3560] text-lg opacity-40 group-hover:opacity-70">›</span>
            </Link>
          ))}
        </div>
      </section>

      {/* BRIDGE TO OLD NAPLES */}
      <div className="bg-[#0d1f3c] border-t-2 border-b-2 border-[#c9a060] px-6 py-10">
        <div className="max-w-2xl mx-auto">
          <p className="font-mono text-[#c9a060] text-[10px] tracking-[0.35em] uppercase mb-4">
            Keep strolling
          </p>
          <h2 className="font-serif text-2xl font-bold text-[#f5f0e8] mb-4 leading-snug">
            Fifth Avenue South is a short walk west
          </h2>
          <p className="font-serif text-[#e8c98a] text-base leading-relaxed opacity-90">
            Cross Tamiami Trail and the Old Naples strolling guide picks up:
            ten stops on Fifth Avenue South and Third Street South, morning
            to dinner.
          </p>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center mt-6 px-5 rounded-sm border border-[#c9a060]
                       font-mono text-xs uppercase tracking-widest text-[#f5f0e8]
                       hover:bg-[#c9a060] hover:text-[#0d1f3c] transition-all"
          >
            The Old Naples guide ›
          </Link>
        </div>
      </div>

      {/* FOOTER */}
      <div className="bg-[#0d1f3c] px-6 py-8 text-center">
        <p className="font-mono text-[10px] tracking-widest text-[#c9a060] opacity-60 uppercase">
          Built by Peachy Kean DevOps
        </p>
        <p className="font-serif italic text-[#c9a060] text-xs opacity-60 mt-1">
          Simple tools for the shops and streets worth walking.
        </p>
        <p className="font-mono text-[10px] text-[#c9a060] opacity-40 tracking-widest mt-6">
          #NaplesDesignDistrict · #NaplesFlorida
        </p>
      </div>

    </main>
  )
}
