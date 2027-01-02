'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import { CHAPTERS } from '@/lib/chapters'

/** Which chapter a page outside the home page belongs to. */
const chapterOf = (path: string) =>
  path.startsWith('/biking') ? 'biking' : path.startsWith('/photo-challenge') ? 'photography' : ''

export default function SiteHeader() {
  const chapter = chapterOf(usePathname())

  return (
    <header className="px-5 pt-5 md:px-14 md:pt-8">
      <div className="flex items-center justify-between">
        <Link href="/" className="text-lg font-medium underline-offset-4 hover:underline">
          lehdev.de
        </Link>
        <ThemeToggle />
      </div>
      <nav aria-label="Chapters" className="mt-4 border-t border-line md:mt-6">
        <ul className="flex justify-between md:grid md:grid-cols-4">
          {CHAPTERS.map(({ id, label }) => (
            <li key={id}>
              <Link
                href={`/#${id}`}
                className={`relative -mt-px block py-3 text-base font-semibold transition-colors hover:text-accent md:text-xl ${
                  chapter === id ? 'text-accent' : ''
                }`}
              >
                {chapter === id && <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-accent" />}
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
