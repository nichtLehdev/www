'use client'

import { useActionState } from 'react'
import { addPerson, searchDiscord } from '@/app/photo-challenge/admin/actions'
import { button, input, muted, secondaryButton } from './styles'

export default function DiscordSearch({ known }: { known: string[] }) {
  const [result, search, pending] = useActionState(searchDiscord, null)

  return (
    <div className="space-y-3">
      <form action={search} className="flex gap-3">
        <input name="query" placeholder="Discord name" aria-label="Discord name" maxLength={32} className={input} />
        <button type="submit" disabled={pending} className={`${button} shrink-0`}>
          Search
        </button>
      </form>
      {result?.error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {result.error}
        </p>
      )}
      {result && !result.error && result.people.length === 0 && (
        <p className={muted}>Nobody found. The search matches the start of a name.</p>
      )}
      <ul className="space-y-2">
        {result?.people.map((person) => (
          <li key={person.id} className="flex flex-wrap items-center justify-between gap-3">
            <span className={muted}>
              {person.name} <span className="font-mono text-sm">@{person.username}</span>
            </span>
            {known.includes(person.id) ? (
              <span className={muted}>Already added</span>
            ) : (
              <form action={addPerson}>
                <input type="hidden" name="id" value={person.id} />
                <button type="submit" className={secondaryButton}>
                  Add
                </button>
              </form>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
