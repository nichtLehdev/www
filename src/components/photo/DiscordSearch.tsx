'use client'

import { useState, useTransition } from 'react'
import { addPerson, listDiscordPeople } from '@/app/photo-challenge/admin/actions'
import type { DiscordPerson } from '@/lib/photo/discord'
import { input, muted } from './styles'

export default function DiscordSearch({ known }: { known: string[] }) {
  const [people, setPeople] = useState<DiscordPerson[] | null>(null)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const [loading, startLoading] = useTransition()
  const [adding, startAdding] = useTransition()

  // The list is fetched once, then filtered here while typing.
  function load() {
    if (people || loading) return
    setError('')
    startLoading(async () => {
      const result = await listDiscordPeople()
      if ('error' in result) setError(result.error)
      else setPeople(result.people)
    })
  }

  const needle = query.trim().toLowerCase()
  const matches = needle
    ? (people ?? []).filter((p) => `${p.name}\n${p.username}`.toLowerCase().includes(needle))
    : []
  const expanded = open && needle !== '' && people !== null

  function add(person: DiscordPerson) {
    if (known.includes(person.id) || adding) return
    const data = new FormData()
    data.set('id', person.id)
    startAdding(async () => {
      await addPerson(data)
      setQuery('')
    })
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === 'Escape') return setOpen(false)
    if (!expanded || matches.length === 0) return
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((i) => (i + step + matches.length) % matches.length)
    } else if (event.key === 'Enter') {
      event.preventDefault()
      add(matches[active])
    }
  }

  return (
    <div className="space-y-2">
      <div className="relative">
        <input
          role="combobox"
          aria-expanded={expanded}
          aria-controls="discord-people"
          aria-activedescendant={expanded && matches[active] ? `discord-${matches[active].id}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          aria-label="Discord name"
          placeholder="Start typing a Discord name"
          className={input}
          value={query}
          onFocus={() => {
            setOpen(true)
            load()
          }}
          onBlur={() => setOpen(false)}
          onChange={(event) => {
            setQuery(event.target.value)
            setActive(0)
            setOpen(true)
            load()
          }}
          onKeyDown={onKeyDown}
        />
        {expanded && (
          <ul
            id="discord-people"
            role="listbox"
            className="absolute z-10 mt-1 max-h-72 w-full overflow-y-auto rounded-lg border border-slate-300 bg-white py-1 shadow-lg dark:border-slate-700 dark:bg-slate-900"
          >
            {matches.length === 0 && <li className={`px-3 py-2 text-sm ${muted}`}>Nobody found.</li>}
            {matches.map((person, i) => (
              <li
                key={person.id}
                id={`discord-${person.id}`}
                role="option"
                aria-selected={i === active}
                aria-disabled={known.includes(person.id)}
                // Keeps the focus in the input, so the list stays open for the click.
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActive(i)}
                onClick={() => add(person)}
                className={`flex cursor-pointer items-center gap-3 px-3 py-2 ${
                  i === active ? 'bg-slate-100 dark:bg-slate-800' : ''
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- tiny remote avatar */}
                <img src={person.avatar} alt="" width={32} height={32} className="h-8 w-8 rounded-full" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm text-slate-900 dark:text-white">{person.name}</span>
                  <span className="block truncate font-mono text-xs text-slate-500 dark:text-slate-400">
                    @{person.username}
                  </span>
                </span>
                {known.includes(person.id) && <span className="text-xs text-slate-500">Added</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
      {loading && <p className={muted}>Loading members…</p>}
      {adding && <p className={muted}>Adding…</p>}
      {error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}
