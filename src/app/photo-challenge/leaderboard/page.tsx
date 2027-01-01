import type { Metadata } from 'next'
import Leaderboard from '@/components/photo/views/Leaderboard'
import { leaderboard } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'

export const metadata: Metadata = {
  title: 'Photo challenge leaderboard',
  robots: { index: false },
}

export default async function LeaderboardPage() {
  const member = await requireMember()
  return <Leaderboard member={member} rows={await leaderboard()} />
}
