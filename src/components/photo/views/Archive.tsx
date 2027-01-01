import Link from 'next/link'
import { monthName } from '@/lib/photo/time'
import Photo from '../Photo'
import Shell from '../Shell'
import type { Latest } from './Home'
import Leaderboard, { type Row } from './Leaderboard'

export default function Archive({
  member,
  months,
  rows,
}: {
  member: { name: string; role?: string | null }
  months: Latest[]
  rows: Row[]
}) {
  return (
    <Shell title="Past months" subtitle="winners and all-time points" current="past" member={member}>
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
      {rows.length > 0 && (
        <section id="leaderboard" className="mt-16 scroll-mt-6 md:mt-24">
          <h2 className="mb-6 text-3xl font-semibold">Leaderboard</h2>
          <Leaderboard rows={rows} />
        </section>
      )}
    </Shell>
  )
}
