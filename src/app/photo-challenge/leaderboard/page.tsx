import type { Metadata } from 'next'
import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import { muted, secondaryButton } from '@/components/photo/styles'
import { leaderboard } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'

export const metadata: Metadata = {
  title: 'Photo challenge leaderboard',
  robots: { index: false },
}

export default async function LeaderboardPage() {
  await requireMember()
  const rows = await leaderboard()

  return (
    <SubpageLayout title="Leaderboard" subtitle="all time">
      <div className="space-y-6">
        <Link href="/photo-challenge" className={`${secondaryButton} inline-block`}>
          Back
        </Link>
        {rows.length === 0 ? (
          <p className={muted}>No month has finished yet.</p>
        ) : (
          <table className="w-full text-left text-slate-700 dark:text-slate-300">
            <thead className="text-sm text-slate-500">
              <tr>
                <th className="py-2 font-normal">Place</th>
                <th className="py-2 font-normal">Name</th>
                <th className="py-2 text-right font-normal">Points</th>
                <th className="py-2 text-right font-normal">Wins</th>
                <th className="py-2 text-right font-normal">Months</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800/60">
              {rows.map((row) => (
                <tr key={row.userId}>
                  <td className="py-2">{row.place}.</td>
                  <td className="py-2">{row.name}</td>
                  <td className="py-2 text-right tabular-nums">{row.points}</td>
                  <td className="py-2 text-right tabular-nums">{row.wins}</td>
                  <td className="py-2 text-right tabular-nums">{row.months}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </SubpageLayout>
  )
}
