import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import { signOut } from '@/app/photo-challenge/actions'

export type Section = 'month' | 'past' | 'admin'

const LINKS: { section: Section; href: string; label: string }[] = [
  { section: 'month', href: '/photo-challenge', label: 'This month' },
  { section: 'past', href: '/photo-challenge/archive', label: 'Past months' },
]

/** The frame of every signed-in challenge page: title, then the ways around the challenge. */
export default function Shell({
  title,
  subtitle,
  current,
  member,
  children,
}: {
  title: string
  subtitle?: string
  current?: Section
  member: { name: string; role?: string | null }
  children: React.ReactNode
}) {
  return (
    <SubpageLayout title={title} subtitle={subtitle} wide compact>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-b border-line pb-3 md:mb-10">
        <nav aria-label="Photo challenge">
          <ul className="flex flex-wrap gap-x-6 gap-y-1">
            {LINKS.map((link) => (
              <li key={link.section}>
                <Link
                  href={link.href}
                  aria-current={current === link.section ? 'page' : undefined}
                  className="block py-1 underline-offset-4 hover:underline aria-[current=page]:text-accent"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <form action={signOut} className="flex items-center gap-3 text-sm text-soft">
          <span>{member.name}</span>
          {member.role === 'admin' && (
            <Link
              href="/photo-challenge/admin"
              aria-current={current === 'admin' ? 'page' : undefined}
              className="py-1 underline underline-offset-4 hover:text-accent aria-[current=page]:text-accent"
            >
              Admin
            </Link>
          )}
          <button type="submit" className="cursor-pointer py-1 underline underline-offset-4 hover:text-accent">
            Sign out
          </button>
        </form>
      </div>
      {children}
    </SubpageLayout>
  )
}
