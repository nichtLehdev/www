import Link from 'next/link'
import { saveLabels } from '@/app/photo-challenge/actions'
import { phaseOf, type Month } from '@/lib/photo/months'
import { formatDay, formatDeadline, monthName } from '@/lib/photo/time'
import Labels from '../Labels'
import Photo from '../Photo'
import PhaseRule from '../PhaseRule'
import UploadForm from '../UploadForm'
import { photoSrc } from '../images'
import { button, secondaryButton } from '../styles'

// A deadline at midnight belongs to the day before.
const lastDay = (deadline: Date) => formatDay(new Date(deadline.getTime() - 1))

export type Own = { id: string; takenOnPhone: boolean; edited: boolean } | undefined

/** A month that is running: its theme, where it stands, your photo and what you can do now. */
export default function MonthSection({ month, own, voted }: { month: Month; own: Own; voted: boolean }) {
  const phase = phaseOf(month)
  const steps = [
    { name: 'Submit', detail: `until ${lastDay(month.submitCloses)}` },
    { name: 'Vote', detail: `until ${lastDay(month.voteCloses)}` },
    { name: 'Results', detail: 'after voting' },
  ]

  return (
    <section className="space-y-6">
      <header>
        <h2 className="break-words text-4xl font-medium leading-none tracking-[-0.02em] md:text-6xl">{month.theme}</h2>
        <p className="mt-2 text-lg text-soft">{monthName(month.month)}</p>
      </header>
      <PhaseRule steps={steps} current={phase === 'submit' ? 0 : 1} />

      <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-14">
        {own && (
          <a href={photoSrc(own.id, 'web')} target="_blank" className="block self-start rounded-sm bg-panel">
            <Photo id={own.id} alt="Your photo" eager className="mx-auto max-h-[70vh] w-full rounded-sm object-contain" />
          </a>
        )}

        <div className={`space-y-6 ${own ? '' : 'lg:col-span-2'}`}>
          {phase === 'submit' && (
            <>
              <p className="max-w-xl leading-relaxed">
                {own ? 'Your photo is in.' : 'Submit one photo.'} You have until {formatDeadline(month.submitCloses)}.
                Others cannot see it yet.
              </p>
              {own && (
                <form action={saveLabels} className="flex flex-wrap items-center gap-4">
                  <input type="hidden" name="month" value={month.month} />
                  <Labels key={own.id} takenOnPhone={own.takenOnPhone} edited={own.edited} />
                  <button type="submit" className={secondaryButton}>
                    Save labels
                  </button>
                </form>
              )}
              <UploadForm month={month.month} replacing={Boolean(own)} />
            </>
          )}
          {phase === 'vote' && (
            <>
              <p className="max-w-xl leading-relaxed">
                Submissions are closed. Voting runs until {formatDeadline(month.voteCloses)}.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link href={`/photo-challenge/vote/${month.month}`} className={button}>
                  {voted ? 'Change your vote' : 'Vote'}
                </Link>
                {voted && <span className="text-soft">Your vote is saved.</span>}
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
