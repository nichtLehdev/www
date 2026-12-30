import type { Metadata } from 'next'
import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import { muted, secondaryButton } from '@/components/photo/styles'
import { archive } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'
import { monthName } from '@/lib/photo/time'

export const metadata: Metadata = {
  title: 'Photo challenge archive',
  robots: { index: false },
}

export default async function ArchivePage() {
  await requireMember()
  const months = await archive()

  return (
    <SubpageLayout title="Archive" subtitle="photo challenge">
      <div className="space-y-6">
        <Link href="/photo-challenge" className={`${secondaryButton} inline-block`}>
          Back
        </Link>
        {months.length === 0 && <p className={muted}>No month has finished yet.</p>}
        <ul className="divide-y divide-slate-200 dark:divide-slate-800/60">
          {months.map((m) => (
            <li key={m.month}>
              <Link href={`/photo-challenge/results/${m.month}`} className="flex items-center gap-4 py-3">
                {m.winners[0] && (
                  // eslint-disable-next-line @next/next/no-img-element -- private image behind a session check
                  <img
                    src={`/photo-challenge/image/${m.winners[0].id}/thumb`}
                    alt=""
                    className="h-16 w-16 rounded-lg object-cover"
                  />
                )}
                <span>
                  <span className="block font-mono text-sm text-slate-500">{monthName(m.month)}</span>
                  <span className="block text-slate-900 dark:text-white">{m.theme}</span>
                  <span className={`block text-sm ${muted}`}>
                    {m.winners.length ? m.winners.map((w) => w.name).join(' and ') : 'No winner'}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </SubpageLayout>
  )
}
