'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'

// Sample branding, shown only on /go/ links. Leave it off a map delivered to a client.
// Comes in over the map, then leaves by itself, on the X, or on any tap.
export default function SampleGreeting() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const show = setTimeout(() => setOpen(true), 700)
    const hide = setTimeout(() => setOpen(false), 6500)
    const bye = () => {
      clearTimeout(show)
      clearTimeout(hide)
      setOpen(false)
    }
    document.addEventListener('pointerdown', bye)
    return () => {
      clearTimeout(show)
      clearTimeout(hide)
      document.removeEventListener('pointerdown', bye)
    }
  }, [])

  return (
    <div
      role="region"
      aria-label="Who made this sample"
      className={`fixed left-3 right-3 top-3 z-50 mx-auto max-w-[480px] rounded-md border-t-[5px] border-[#ef9d3c]
                  bg-[#faf7f2] px-4 pt-6 pb-4 text-center text-[#14233d] shadow-2xl
                  transition-all duration-500 motion-reduce:transition-none
                  ${open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-3 opacity-0'}`}
    >
      <button
        type="button"
        aria-label="Close"
        onClick={() => setOpen(false)}
        className="absolute right-0.5 top-0.5 h-11 w-11 cursor-pointer text-3xl leading-none text-[#555e6c]"
      >
        &times;
      </button>
      <Image
        src="/pkdo-logo.svg"
        alt="Peachy Kean DevOps"
        width={210}
        height={57}
        unoptimized
        className="mx-auto h-auto w-[210px] max-w-[70%]"
      />
      <div className="mt-4 rounded border-[1.5px] border-dashed border-[#14233d] p-3 font-mono text-xs font-bold uppercase tracking-[0.2em]">
        Your brand goes here
      </div>
    </div>
  )
}
