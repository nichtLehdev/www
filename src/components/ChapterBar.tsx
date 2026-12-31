'use client'

import { useEffect, useState } from 'react'
import { CHAPTERS } from '@/lib/chapters'

/** Stays at the top while reading and marks the chapter on screen. */
export default function ChapterBar() {
  const [current, setCurrent] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(entry.target.id)
          else setCurrent((id) => (id === entry.target.id ? '' : id))
        }
      },
      // A thin band a third of the way down the screen.
      { rootMargin: '-33% 0px -66% 0px' },
    )
    for (const { id } of CHAPTERS) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav aria-label="Sections" className="sticky top-0 z-20 bg-ground px-5 md:px-14">
      <ul className="flex justify-between border-b border-line md:grid md:grid-cols-4">
        {CHAPTERS.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              className="relative block py-3 text-base font-semibold transition-colors hover:text-accent aria-[current]:text-accent md:text-xl"
            >
              {current === id && <span aria-hidden className="absolute inset-x-0 -bottom-px h-1 bg-accent" />}
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
