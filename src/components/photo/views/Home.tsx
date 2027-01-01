import Link from 'next/link'
import { phaseOf, type Month } from '@/lib/photo/months'
import { formatDeadline, monthName } from '@/lib/photo/time'
import Photo from '../Photo'
import Shell from '../Shell'
import ThemePick from '../ThemePick'
import MonthSection, { type Own } from './MonthSection'

export type Latest = { month: string; theme: string; winners: { id: string; name: string }[] }

export default function Home({
  member,
  shown,
  latest,
  picks,
  used,
}: {
  member: { name: string; role?: string | null }
  shown: { month: Month; own: Own; voted: boolean }[]
  latest?: Latest
  picks: { month: string; theme: string }[]
  used: string[]
}) {
  const running = shown.filter((s) => phaseOf(s.month) !== 'upcoming')
  const upcoming = shown.find((s) => phaseOf(s.month) === 'upcoming')?.month
  const winner = latest?.winners[0]

  return (
    <Shell title="Photo challenge" subtitle="one theme, one photo, every month" current="month" member={member}>
      <div className="space-y-16 md:space-y-24">
        {picks.map((pick) => (
          <ThemePick key={pick.month} month={pick.month} theme={pick.theme} used={used} />
        ))}
        {running.map(({ month, own, voted }) => (
          <MonthSection key={month.month} month={month} own={own} voted={voted} />
        ))}

        {upcoming ? (
          <p className="border-t border-line pt-5 text-soft">
            <span className="block text-2xl font-semibold text-ink">Next: {upcoming.theme}</span>
            Submissions open on {formatDeadline(upcoming.submitOpens)}.
          </p>
        ) : (
          running.length === 0 && <p className="text-soft">The next theme is coming soon.</p>
        )}

        {latest && (
          <Link href={`/photo-challenge/results/${latest.month}`} className="group block">
            {winner && (
              <Photo
                id={winner.id}
                alt={`Winning photo by ${winner.name}`}
                className="aspect-[3/2] w-full rounded-sm object-cover md:aspect-[21/9]"
              />
            )}
            <span className="mt-4 block text-2xl font-semibold group-hover:text-accent">
              Results for {monthName(latest.month)}: {latest.theme}
            </span>
            <span className="block text-soft">
              {latest.winners.length ? `Won by ${latest.winners.map((w) => w.name).join(' and ')}` : 'No winner'}
            </span>
          </Link>
        )}
      </div>
    </Shell>
  )
}
