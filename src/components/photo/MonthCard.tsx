import { saveLabels } from '@/app/photo-challenge/actions'
import { phaseOf, type Month } from '@/lib/photo/months'
import { formatDeadline, monthName } from '@/lib/photo/time'
import Link from 'next/link'
import Labels from './Labels'
import UploadForm from './UploadForm'
import { button, muted, secondaryButton } from './styles'

type Own = { id: string; takenOnPhone: boolean; edited: boolean } | undefined

export default function MonthCard({ month, own, voted }: { month: Month; own: Own; voted: boolean }) {
  const phase = phaseOf(month)

  return (
    <section className="space-y-4 rounded-xl border border-slate-200 p-5 dark:border-slate-800">
      <header>
        <p className="font-mono text-sm text-slate-500 dark:text-slate-400">{monthName(month.month)}</p>
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{month.theme}</h2>
      </header>
      <p className={muted}>
        {phase === 'upcoming' && `Submissions open on ${formatDeadline(month.submitOpens)}.`}
        {phase === 'submit' && `Submit until ${formatDeadline(month.submitCloses)}. Others cannot see your photo yet.`}
        {phase === 'vote' && `Submissions are closed. Voting runs until ${formatDeadline(month.voteCloses)}.`}
      </p>

      {phase === 'vote' && (
        <div className="flex flex-wrap items-center gap-3">
          <Link href={`/photo-challenge/vote/${month.month}`} className={button}>
            {voted ? 'Change your vote' : 'Vote'}
          </Link>
          {voted && <span className={muted}>Your vote is saved.</span>}
        </div>
      )}

      {own && (
        <a href={`/photo-challenge/image/${own.id}/web`} target="_blank" className="block">
          {/* eslint-disable-next-line @next/next/no-img-element -- private image behind a session check */}
          <img src={`/photo-challenge/image/${own.id}/thumb`} alt="Your photo" className="max-h-80 rounded-lg" />
        </a>
      )}

      {phase === 'submit' && own && (
        <form action={saveLabels} className="flex flex-wrap items-center gap-4">
          <input type="hidden" name="month" value={month.month} />
          <Labels key={own.id} takenOnPhone={own.takenOnPhone} edited={own.edited} />
          <button type="submit" className={secondaryButton}>
            Save labels
          </button>
        </form>
      )}

      {phase === 'submit' && <UploadForm month={month.month} replacing={Boolean(own)} />}
    </section>
  )
}
