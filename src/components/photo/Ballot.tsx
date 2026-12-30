'use client'

import { useState, useTransition } from 'react'
import { submitVotes } from '@/app/photo-challenge/actions'
import type { BallotPhoto } from '@/lib/photo/votes'
import { button, muted } from './styles'

const POINTS = [3, 2, 1]

export default function Ballot({
  month,
  photos,
  saved,
}: {
  month: string
  photos: BallotPhoto[]
  saved: Record<string, number>
}) {
  // points -> photo ID
  const [picks, setPicks] = useState<Record<number, string>>(() =>
    Object.fromEntries(Object.entries(saved).map(([id, points]) => [points, id])),
  )
  const [message, setMessage] = useState('')
  const [pending, startSaving] = useTransition()

  const others = photos.filter((p) => !p.own).length
  const ranks = POINTS.slice(0, others)
  const complete = ranks.length > 0 && ranks.every((points) => picks[points])

  function pick(points: number, id: string) {
    setMessage('')
    setPicks((current) => {
      const next = { ...current }
      const wasSelected = next[points] === id
      // A photo holds one rank at most.
      for (const rank of POINTS) if (next[rank] === id) delete next[rank]
      if (!wasSelected) next[points] = id
      return next
    })
  }

  function save() {
    startSaving(async () => {
      const result = await submitVotes(month, ranks.map((points) => picks[points]))
      setMessage('error' in result ? result.error : 'Your vote is saved.')
    })
  }

  if (photos.length === 0) return <p className={muted}>Nobody submitted a photo this month.</p>

  return (
    <div className="space-y-10">
      <ul className="space-y-8">
        {photos.map((photo, i) => (
          <li key={photo.id} className="space-y-2">
            <a href={`/photo-challenge/image/${photo.id}/web`} target="_blank" className="block">
              {/* eslint-disable-next-line @next/next/no-img-element -- private image behind a session check */}
              <img
                src={`/photo-challenge/image/${photo.id}/web`}
                alt={`Photo ${i + 1}`}
                width={photo.width}
                height={photo.height}
                loading={i < 2 ? 'eager' : 'lazy'}
                className="mx-auto h-auto max-h-[75vh] w-auto max-w-full rounded-lg"
              />
            </a>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-sm text-slate-500 dark:text-slate-400">#{i + 1}</span>
              {photo.own ? (
                <span className={`text-sm ${muted}`}>Your photo</span>
              ) : (
                ranks.map((points) => (
                  <button
                    key={points}
                    type="button"
                    aria-pressed={picks[points] === photo.id}
                    onClick={() => pick(points, photo.id)}
                    // Faded when another photo holds these points. A tap moves them here.
                    title={picks[points] && picks[points] !== photo.id ? 'Move these points here' : undefined}
                    className={`rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-600 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white dark:border-slate-700 dark:text-slate-300 dark:aria-pressed:border-white dark:aria-pressed:bg-white dark:aria-pressed:text-slate-900 ${
                      picks[points] && picks[points] !== photo.id ? 'opacity-35' : ''
                    }`}
                  >
                    {points} {points === 1 ? 'point' : 'points'}
                  </button>
                ))
              )}
              <span className="ml-auto text-xs text-slate-500">
                {[photo.takenOnPhone && 'phone', photo.edited && 'edited'].filter(Boolean).join(', ')}
              </span>
            </div>
          </li>
        ))}
      </ul>

      {ranks.length > 0 && (
        <div className="sticky bottom-4 flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-lg dark:border-slate-800 dark:bg-slate-900">
          <button type="button" onClick={save} disabled={!complete || pending} className={`${button} disabled:opacity-40`}>
            {pending ? 'Saving…' : 'Save vote'}
          </button>
          <span role="status" className={`text-sm ${muted}`}>
            {message || `${ranks.filter((p) => picks[p]).length} of ${ranks.length} picked`}
          </span>
        </div>
      )}
    </div>
  )
}
