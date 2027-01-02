import type { Metadata } from 'next'
import Home from '@/components/photo/views/Home'
import SignedOut from '@/components/photo/views/SignedOut'
import { listMonths, phaseOf } from '@/lib/photo/months'
import { getOwnPhoto } from '@/lib/photo/photos'
import { archive, themePicks } from '@/lib/photo/results'
import { getMember } from '@/lib/photo/session'
import { myVotes } from '@/lib/photo/votes'

// Processing a large photo after upload can take a while.
export const maxDuration = 60

export const metadata: Metadata = {
  title: 'Photo challenge',
  robots: { index: false },
}

export default async function PhotoChallengePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const member = await getMember()
  const { error } = await searchParams

  // Months that are running now, plus the next one to come.
  const months = member ? await listMonths() : []
  const running = months.filter((m) => ['submit', 'vote'].includes(phaseOf(m)))
  const upcoming = months.find((m) => phaseOf(m) === 'upcoming')
  const shown = await Promise.all(
    [...running, ...(upcoming ? [upcoming] : [])].map(async (m) => ({
      month: m,
      own: await getOwnPhoto(member!.id, m.month),
      voted: Object.keys(await myVotes(m.month, member!.id)).length > 0,
    })),
  )

  const picks = member ? await themePicks(member.id) : []
  const latest = member ? (await archive())[0] : undefined
  const used = months.map((m) => m.theme)

  if (member) {
    return <Home member={member} shown={shown} latest={latest} picks={picks} used={used} />
  }
  return <SignedOut error={Boolean(error)} />
}
