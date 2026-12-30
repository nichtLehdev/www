import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import SubpageLayout from '@/components/SubpageLayout'
import { muted, secondaryButton } from '@/components/photo/styles'
import { standings } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'
import { monthName } from '@/lib/photo/time'

export const metadata: Metadata = {
  title: 'Photo challenge results',
  robots: { index: false },
}

export default async function ResultsPage({ params }: { params: Promise<{ month: string }> }) {
  await requireMember()
  const result = await standings((await params).month)
  if (!result) redirect('/photo-challenge')

  return (
    <SubpageLayout title={result.month.theme} subtitle={`results, ${monthName(result.month.month)}`}>
      <div className="space-y-8">
        <Link href="/photo-challenge/archive" className={`${secondaryButton} inline-block`}>
          All months
        </Link>
        {result.ranking.length === 0 && <p className={muted}>Nobody submitted a photo this month.</p>}
        <ol className="space-y-10">
          {result.ranking.map((entry) => (
            <li key={entry.id} className="space-y-2">
              <p className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl font-semibold text-slate-900 dark:text-white">{entry.place}.</span>
                <span className="text-lg text-slate-900 dark:text-white">{entry.name}</span>
                <span className={muted}>
                  {entry.points} {entry.points === 1 ? 'point' : 'points'}
                </span>
                <span className="ml-auto text-xs text-slate-500">
                  {[entry.takenOnPhone && 'phone', entry.edited && 'edited'].filter(Boolean).join(', ')}
                </span>
              </p>
              <a href={`/photo-challenge/image/${entry.id}/web`} target="_blank" className="block">
                {/* eslint-disable-next-line @next/next/no-img-element -- private image behind a session check */}
                <img
                  src={`/photo-challenge/image/${entry.id}/web`}
                  alt={`Photo by ${entry.name}`}
                  width={entry.width}
                  height={entry.height}
                  loading={entry.place === 1 ? 'eager' : 'lazy'}
                  className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-lg"
                />
              </a>
            </li>
          ))}
        </ol>
      </div>
    </SubpageLayout>
  )
}
