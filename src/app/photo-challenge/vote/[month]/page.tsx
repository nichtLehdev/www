import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import SubpageLayout from '@/components/SubpageLayout'
import Ballot from '@/components/photo/Ballot'
import { muted, secondaryButton } from '@/components/photo/styles'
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
    <SubpageLayout title={month.theme} subtitle="vote for your top three">
      <div className="space-y-6">
        <Link href="/photo-challenge" className={`${secondaryButton} inline-block`}>
          Back
        </Link>
        <p className={muted}>
          Give 3, 2 and 1 points. You can change your vote until {formatDeadline(month.voteCloses)}.
        </p>
        <Ballot month={month.month} photos={photos} saved={saved} />
      </div>
    </SubpageLayout>
  )
}
