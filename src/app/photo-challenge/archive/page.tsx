import type { Metadata } from 'next'
import Archive from '@/components/photo/views/Archive'
import { archive, leaderboard } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'

export const metadata: Metadata = {
  title: 'Photo challenge past months',
  robots: { index: false },
}

export default async function ArchivePage() {
  const member = await requireMember()
  const [months, rows] = await Promise.all([archive(), leaderboard()])
  return <Archive member={member} months={months} rows={rows} />
}
