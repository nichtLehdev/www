import Link from 'next/link'
import { LEGAL_LINKS } from '@/lib/chapters'

export default function Footer() {
  return (
    <footer className="mx-5 flex flex-col gap-3 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between md:mx-14">
      <span className="text-soft">lars.dev · lehdev · nichtLehdev</span>
      <nav aria-label="Contact and legal" className="flex flex-wrap gap-x-6 gap-y-1">
        {LEGAL_LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className="underline-offset-4 hover:underline">
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  )
}
