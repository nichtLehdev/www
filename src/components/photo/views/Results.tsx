import { monthName } from '@/lib/photo/time'
import Photo from '../Photo'
import Shell from '../Shell'
import { labelsText, photoSrc } from '../images'

type Entry = { id: string; place: number; name: string; points: number; takenOnPhone: boolean; edited: boolean }

const points = (n: number) => `${n} ${n === 1 ? 'point' : 'points'}`

function Figure({ entry, winner }: { entry: Entry; winner: boolean }) {
  return (
    <figure>
      <a href={photoSrc(entry.id, 'web')} target="_blank" className={`block rounded-sm ${winner ? 'w-fit max-w-full' : 'bg-panel'}`}>
        <Photo
          id={entry.id}
          alt={`Photo by ${entry.name}`}
          eager={winner}
          className={`rounded-sm ${winner ? 'h-auto max-h-[70vh] w-auto max-w-full' : 'aspect-[3/2] w-full object-contain'}`}
        />
      </a>
      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-3">
        <span className={`font-semibold tabular-nums ${winner ? 'text-4xl' : 'text-xl'}`}>{entry.place}.</span>
        <span className={winner ? 'text-3xl font-semibold' : 'text-lg'}>{entry.name}</span>
        <span className="text-soft">{points(entry.points)}</span>
        <span className="ml-auto text-xs text-soft">{labelsText(entry)}</span>
      </figcaption>
    </figure>
  )
}

export default function Results({
  member,
  month,
  theme,
  ranking,
}: {
  member: { name: string; role?: string | null }
  month: string
  theme: string
  ranking: Entry[]
}) {
  // A month without any votes has no winner to set apart.
  const won = ranking.filter((e) => e.place === 1 && e.points > 0)
  const rest = ranking.filter((e) => !won.includes(e))

  return (
    <Shell title={theme} subtitle={`results, ${monthName(month)}`} current="archive" member={member}>
      {ranking.length === 0 && <p className="text-soft">Nobody submitted a photo this month.</p>}
      <div className="space-y-14">
        {won.length > 0 && (
          <div className={`grid gap-6 ${won.length > 1 ? 'md:grid-cols-2' : ''}`}>
            {won.map((entry) => (
              <Figure key={entry.id} entry={entry} winner />
            ))}
          </div>
        )}
        {rest.length > 0 && (
          <ol className="grid gap-x-6 gap-y-10 border-t border-line pt-10 sm:grid-cols-2 xl:grid-cols-3">
            {rest.map((entry) => (
              <li key={entry.id}>
                <Figure entry={entry} winner={false} />
              </li>
            ))}
          </ol>
        )}
      </div>
    </Shell>
  )
}
