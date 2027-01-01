import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import Ballot from '@/components/photo/Ballot'
import Shell from '@/components/photo/Shell'
import { getMonth, phaseOf } from '@/lib/photo/months'
import { requireMember } from '@/lib/photo/session'
import { formatDeadline } from '@/lib/photo/time'
import { ballot, myVotes } from '@/lib/photo/votes'

export const metadata: Metadata = {
  title: 'Photo challenge vote',
  robots: { index: false },
}

export default async function VotePage({ params }: { params: Promise<{ month: string }> }) {
  const member = await requireMember()
  const month = await getMonth((await params).month)
  if (!month || phaseOf(month) !== 'vote') redirect('/photo-challenge')

  const photos = await ballot(month.month, member.id)
  const saved = await myVotes(month.month, member.id)

  return (
    <Shell title={month.theme} subtitle="vote for your top three" current="month" member={member}>
      <p className="mb-8 max-w-xl leading-relaxed text-soft">
        Give 3, 2 and 1 points. You can change your vote until {formatDeadline(month.voteCloses)}.
      </p>
      <Ballot month={month.month} photos={photos} saved={saved} />
    </Shell>
  )
}
