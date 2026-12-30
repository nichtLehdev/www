'use client'

import { useActionState } from 'react'
import { saveMonth } from '@/app/photo-challenge/admin/actions'
import ThemeInput from './ThemeInput'
import { button, input, muted } from './styles'

type Values = { month: string; theme: string; submitOpens: string; submitCloses: string; voteCloses: string }

const TIMES = [
  ['submitOpens', 'Submissions open'],
  ['submitCloses', 'Submissions close, voting opens'],
  ['voteCloses', 'Voting closes'],
] as const

export default function MonthForm({ values, used }: { values: Values; used: string[] }) {
  const [message, action, pending] = useActionState(saveMonth, null)

  return (
    <form action={action} className="mt-3 space-y-3">
      <input type="hidden" name="month" value={values.month} />
      <ThemeInput initial={values.theme} used={used} />
      {TIMES.map(([name, label]) => (
        <label key={name} className="block text-sm">
          <span className={muted}>{label} (Berlin time)</span>
          <input type="datetime-local" name={name} required defaultValue={values[name]} className={input} />
        </label>
      ))}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={pending} className={button}>
          Save
        </button>
        <span role="status" className={muted}>
          {message}
        </span>
      </div>
    </form>
  )
}
