'use client'

import { useState, useTransition } from 'react'
import { submitVotes } from '@/app/photo-challenge/actions'
import type { BallotPhoto } from '@/lib/photo/votes'
import Photo from './Photo'
import { labelsText, photoSrc } from './images'
import { button } from './styles'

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

  if (photos.length === 0) return <p className="text-soft">Nobody submitted a photo this month.</p>

  return (
    <div className="space-y-10">
      <ul className="grid gap-x-6 gap-y-10 md:grid-cols-2 2xl:grid-cols-3">
        {photos.map((photo, i) => (
          <li key={photo.id} className="space-y-3">
            <a href={photoSrc(photo.id, 'web')} target="_blank" className="block rounded-sm bg-panel">
              {/* The same box for every photo, and never cropped, so they compare fairly. */}
              <Photo id={photo.id} alt={`Photo ${i + 1}`} eager={i < 2} className="aspect-[4/3] w-full object-contain" />
            </a>
            <div className="flex flex-wrap items-center gap-2">
              <span className="mr-1 text-lg font-semibold tabular-nums">#{i + 1}</span>
              {photo.own ? (
                <span className="py-1.5 text-sm text-soft">Your photo</span>
              ) : (
                ranks.map((points) => (
                  <button
                    key={points}
                    type="button"
                    aria-pressed={picks[points] === photo.id}
                    onClick={() => pick(points, photo.id)}
                    // Faded when another photo holds these points. A tap moves them here.
                    title={picks[points] && picks[points] !== photo.id ? 'Move these points here' : undefined}
                    className={`cursor-pointer rounded-sm border border-line px-3 py-1.5 text-sm text-soft transition-colors hover:border-ink aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-ground ${
                      picks[points] && picks[points] !== photo.id ? 'opacity-35' : ''
                    }`}
                  >
                    {points} {points === 1 ? 'point' : 'points'}
                  </button>
                ))
              )}
              <span className="ml-auto text-xs text-soft">{labelsText(photo)}</span>
            </div>
          </li>
        ))}
      </ul>

      {ranks.length > 0 && (
        <div className="sticky bottom-0 -mx-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-line bg-panel px-5 py-3 shadow-lg md:-mx-14 md:gap-x-6 md:px-14">
          {/* The three places, filled as you pick. */}
          <ol className="flex gap-2 md:gap-3">
            {ranks.map((points) => {
              const index = photos.findIndex((p) => p.id === picks[points])
              return (
                <li key={points} className="w-14 text-center text-xs text-soft md:w-20">
                  {index >= 0 ? (
                    <Photo id={picks[points]} size="thumb" alt={`Photo ${index + 1}`} eager className="h-12 w-full rounded-sm object-cover" />
                  ) : (
                    <span className="block h-12 rounded-sm border border-dashed border-line" />
                  )}
                  {points} {points === 1 ? 'point' : 'points'}
                </li>
              )
            })}
          </ol>
          <button type="button" onClick={save} disabled={!complete || pending} className={button}>
            {pending ? 'Saving…' : 'Save vote'}
          </button>
          <span role="status" className="text-sm text-soft">
            {message || `${ranks.filter((p) => picks[p]).length} of ${ranks.length} picked`}
          </span>
        </div>
      )}
    </div>
  )
}
