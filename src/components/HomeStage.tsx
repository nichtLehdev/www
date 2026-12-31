'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { CHAPTERS, LEGAL_LINKS } from '@/lib/chapters'

const PHOTOS = [
  { src: '/biking/tarmac.jpg', name: 'S-Works Tarmac SL8', position: '42% 45%' },
  { src: '/biking/endurace.jpg', name: 'Canyon Endurace CF 7', position: '50% 58%' },
  { src: '/biking/cube.jpg', name: 'Cube Attention SL', position: '45% 50%' },
]

/** The home page: one of the ride photos, with the chapters on the horizon rule. */
export default function HomeStage() {
  const [current, setCurrent] = useState(0)
  const photo = PHOTOS[current]

  return (
    <div className="on-photo relative isolate flex min-h-svh flex-col overflow-hidden bg-ground text-ink">
      <div className="absolute inset-x-0 top-0 h-[58svh] overflow-hidden md:inset-0 md:h-auto">
        <Image
          key={photo.src}
          src={photo.src}
          alt={`${photo.name} parked at the roadside`}
          fill
          priority={current === 0}
          sizes="(max-width: 767px) 180vw, 100vw"
          quality={85}
          className="animate-settle object-cover"
          style={{ objectPosition: photo.position }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(13_18_11/0.8),rgb(13_18_11/0.45)_11%,rgb(13_18_11/0)_26%,rgb(13_18_11/0)_55%,rgb(13_18_11)_100%)] md:bg-[linear-gradient(180deg,rgb(13_18_11/0.68),rgb(13_18_11/0.35)_10%,rgb(13_18_11/0)_22%,rgb(13_18_11/0)_45%,rgb(13_18_11/0.94)_84%)]"
        />
      </div>

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pt-5 [text-shadow:0_1px_8px_rgb(0_0_0/0.8)] md:px-14 md:pt-8">
        <span className="text-lg font-medium">lehdev.de</span>
        <div className="flex items-center gap-4 md:gap-6">
          <nav aria-label="Contact and legal" className="flex gap-3 text-sm md:gap-6 md:text-base">
            {LEGAL_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="py-2 underline-offset-4 hover:underline">
                {label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main className="relative flex flex-1 flex-col justify-end px-5 pb-6 pt-[42svh] md:px-14 md:pb-9 md:pt-48">
        <div className="pointer-events-none flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between md:gap-12 md:pb-10">
          <h1 className="text-[6.5rem] font-medium leading-[0.8] tracking-[-0.035em] md:text-[clamp(8rem,13vw,13rem)]">
            Lars
          </h1>
          <p className="max-w-md text-lg leading-snug md:pb-2 md:text-2xl">
            Software engineer from Germany. Also a trumpet player, a road cyclist and someone with a camera.
          </p>
        </div>

        <nav aria-label="Chapters" className="relative">
          <div aria-hidden className="animate-draw absolute inset-x-0 top-0 h-px bg-line" />
          <ul className="grid grid-cols-2 md:grid-cols-4">
            {CHAPTERS.map(({ href, label, blurb }) => {
              // The chapter the photograph belongs to is marked on the rule.
              const shown = href === '/biking'
              return (
                <li key={href} className="relative">
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-1 bg-accent ${shown ? 'animate-draw' : 'hidden'}`}
                  />
                  <Link href={href} className={`group block pt-4 pr-3 md:pt-5 ${shown ? "" : "pb-4"}`}>
                    <span
                      className={`block text-2xl font-semibold underline-offset-4 group-hover:underline md:text-3xl ${shown ? 'text-accent' : ''}`}
                    >
                      {label}
                    </span>
                    <span className="mt-0.5 block text-sm text-soft md:text-base">
                      {shown ? `This photo: ${photo.name}` : blurb}
                    </span>
                  </Link>
                  {shown && (
                    <button
                      type="button"
                      onClick={() => setCurrent((current + 1) % PHOTOS.length)}
                      className="cursor-pointer py-2 text-sm underline underline-offset-4 md:text-base"
                    >
                      Next bike
                    </button>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </main>
    </div>
  )
}
