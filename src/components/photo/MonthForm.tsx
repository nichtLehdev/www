'use client'

import { useActionState } from 'react'
import { saveMonth } from '@/app/photo-challenge/admin/actions'
import { button, input, muted } from './styles'

type Values = { month: string; theme: string; submitOpens: string; submitCloses: string; voteCloses: string }

const TIMES = [
  ['submitOpens', 'Submissions open'],
  ['submitCloses', 'Submissions close, voting opens'],
  ['voteCloses', 'Voting closes'],
] as const

export default function MonthForm({ values }: { values: Values }) {
  const [message, action, pending] = useActionState(saveMonth, null)

  return (
    <form action={action} className="mt-3 space-y-3">
      <input type="hidden" name="month" value={values.month} />
      <label className="block text-sm">
        <span className={muted}>Theme</span>
        <input name="theme" required maxLength={100} defaultValue={values.theme} className={input} />
      </label>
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
