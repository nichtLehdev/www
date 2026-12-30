import type { Metadata } from 'next'
import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import DiscordButton from '@/components/photo/DiscordButton'
import MonthCard from '@/components/photo/MonthCard'
import ThemePick from '@/components/photo/ThemePick'
import { muted, secondaryButton } from '@/components/photo/styles'
import { listMonths, phaseOf } from '@/lib/photo/months'
import { getOwnPhoto } from '@/lib/photo/photos'
import { archive, themePicks } from '@/lib/photo/results'
import { getMember } from '@/lib/photo/session'
import { monthName } from '@/lib/photo/time'
import { myVotes } from '@/lib/photo/votes'
import { signOut } from './actions'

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

  return (
    <SubpageLayout title="Photo challenge" subtitle="one theme, one photo, every month">
      {member ? (
        <div className="space-y-6">
          <p className={muted}>Signed in as {member.name}.</p>
          {latest && (
            <p className={muted}>
              <Link href={`/photo-challenge/results/${latest.month}`} className="underline">
                Results for {monthName(latest.month)}: {latest.theme}
              </Link>
            </p>
          )}
          {picks.map((pick) => (
            <ThemePick key={pick.month} month={pick.month} theme={pick.theme} used={used} />
          ))}
          {shown.length === 0 && <p className={muted}>The next theme is coming soon.</p>}
          {shown.map(({ month, own, voted }) => (
            <MonthCard key={month.month} month={month} own={own} voted={voted} />
          ))}
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/photo-challenge/archive" className={secondaryButton}>
              Archive
            </Link>
            <Link href="/photo-challenge/leaderboard" className={secondaryButton}>
              Leaderboard
            </Link>
            {member.role === 'admin' && (
              <Link href="/photo-challenge/admin" className={secondaryButton}>
                Admin
              </Link>
            )}
            <form action={signOut}>
              <button type="submit" className={secondaryButton}>
                Sign out
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {error && (
            <p role="alert" className="text-red-600 dark:text-red-400">
              Sign-in did not work. An admin has to add you or send you an invite link first.
            </p>
          )}
          <p className={muted}>
            A private monthly photo contest for friends. Ask an admin to add you or send you an invite link.
          </p>
          <DiscordButton />
        </div>
      )}
    </SubpageLayout>
  )
}
