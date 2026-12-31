'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import ThemeToggle from './ThemeToggle'
import { CHAPTERS, LEGAL_LINKS, type ChapterId } from '@/lib/chapters'

/** The opening screen: the selected chapter's photograph above the horizon rule. */
export default function HomeStage() {
  const [selected, setSelected] = useState<ChapterId>('biking')
  const { photo } = CHAPTERS.find((c) => c.id === selected)!
  const zoom = 'zoom' in photo ? photo.zoom : 1

  return (
    <div className="on-photo relative isolate flex min-h-svh flex-col overflow-hidden bg-ground text-ink">
      <div className="absolute inset-x-0 top-0 h-[52svh] overflow-hidden md:inset-0 md:h-auto">
        <Image
          key={selected}
          src={photo.src}
          alt={photo.alt}
          fill
          priority={selected === 'biking'}
          sizes={zoom > 1 ? '250vw' : '(max-width: 767px) 180vw, 100vw'}
          quality={85}
          className="animate-settle object-cover"
          style={{ objectPosition: photo.position, scale: zoom, transformOrigin: '30% 0%' }}
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgb(13_18_11/0.8),rgb(13_18_11/0.45)_11%,rgb(13_18_11/0)_26%,rgb(13_18_11/0)_55%,rgb(13_18_11)_100%)] md:bg-[linear-gradient(180deg,rgb(13_18_11/0.68),rgb(13_18_11/0.35)_10%,rgb(13_18_11/0)_22%,rgb(13_18_11/0)_45%,rgb(13_18_11/0.94)_84%)]"
        />
      </div>

      <header className="relative z-10 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 px-5 pt-5 [text-shadow:0_1px_8px_rgb(0_0_0/0.8)] md:px-14 md:pt-8">
        <span className="text-lg font-medium">lehdev.de</span>
        <div className="flex items-center gap-2 md:gap-6">
          <nav aria-label="Contact and legal" className="flex gap-2.5 text-sm md:gap-6 md:text-base">
            {LEGAL_LINKS.map(({ href, label }) => (
              <Link key={href} href={href} className="py-2 underline-offset-4 hover:underline">
                {label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <div className="relative flex flex-1 flex-col justify-end px-5 pb-6 pt-[30svh] md:px-14 md:pb-9 md:pt-48">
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
            {CHAPTERS.map(({ id, label, blurb }) => {
              const shown = id === selected
              return (
                <li key={id} className="relative pb-3">
                  <span
                    aria-hidden
                    className={`absolute inset-x-0 top-0 h-1 bg-accent ${shown ? 'animate-draw' : 'hidden'}`}
                  />
                  <button
                    type="button"
                    aria-pressed={shown}
                    onClick={() => setSelected(id)}
                    className="group block w-full cursor-pointer pt-4 pr-3 text-left md:pt-5"
                  >
                    <span
                      className={`block text-2xl font-semibold underline-offset-4 group-hover:underline md:text-3xl ${shown ? 'text-accent' : ''}`}
                    >
                      {label}
                    </span>
                    <span className="mt-0.5 block text-sm text-soft md:text-base">{blurb}</span>
                  </button>
                  {/* Keeps its space when hidden, so selecting does not move the rule. */}
                  <a
                    href={`#${id}`}
                    className={`inline-block py-2 text-sm underline underline-offset-4 md:text-base ${shown ? '' : 'invisible'}`}
                  >
                    See details<span className="sr-only"> about {label}</span>
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </div>
  )
}
