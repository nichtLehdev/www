'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import ThemeToggle from './ThemeToggle'
import { CHAPTERS } from '@/lib/chapters'

const within = (path: string, href: string) => path === href || path.startsWith(`${href}/`)

export default function SiteHeader() {
  const path = usePathname()
  const chapter = CHAPTERS.find(
    (c) => within(path, c.href) || c.pages.some((p) => within(path, p.href)),
  )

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
          {CHAPTERS.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={path === href ? 'page' : undefined}
                className={`relative -mt-px block py-3 text-base font-semibold transition-colors hover:text-accent md:text-xl ${
                  chapter?.href === href ? 'text-accent' : ''
                }`}
              >
                {chapter?.href === href && (
                  <span aria-hidden className="absolute inset-x-0 top-0 h-1 bg-accent" />
                )}
                {label}
              </Link>
            </li>
          ))}
        </ul>
        {chapter && chapter.pages.length > 0 && (
          <ul className="flex gap-6 text-base text-soft">
            {[{ href: chapter.href, label: 'Overview' }, ...chapter.pages].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={path === href ? 'page' : undefined}
                  className="block py-1 underline-offset-4 hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}
