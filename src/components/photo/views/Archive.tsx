import Link from 'next/link'
import { monthName } from '@/lib/photo/time'
import Photo from '../Photo'
import Shell from '../Shell'
import type { Latest } from './Home'

export default function Archive({ member, months }: { member: { name: string; role?: string | null }; months: Latest[] }) {
  return (
    <Shell title="Archive" subtitle="every month so far" current="archive" member={member}>
      {months.length === 0 && <p className="text-soft">No month has finished yet.</p>}
      <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-3">
        {months.map((m) => (
          <li key={m.month}>
            <Link href={`/photo-challenge/results/${m.month}`} className="group block">
              {m.winners[0] ? (
                <Photo id={m.winners[0].id} size="thumb" alt="" className="aspect-[3/2] w-full rounded-sm object-cover" />
              ) : (
                <span className="block aspect-[3/2] w-full rounded-sm bg-panel" />
              )}
              <span className="mt-3 block text-2xl font-semibold group-hover:text-accent">{m.theme}</span>
              <span className="block text-sm text-soft">
                {monthName(m.month)}, {m.winners.length ? m.winners.map((w) => w.name).join(' and ') : 'no winner'}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Shell>
  )
}
