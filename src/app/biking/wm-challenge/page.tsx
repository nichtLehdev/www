import SubpageLayout from '@/components/SubpageLayout'
import { spieltage } from './spieltage'
import { restDays } from './rest-days'
import type { Spieltag, Match, StravaActivity, RestDay } from './types'

const totalTarget = spieltage.reduce((s, d) => s + d.target, 0)
const restRides = restDays.flatMap((d) => d.strava)
const totalCovered =
  spieltage.reduce((s, d) => s + d.covered, 0) +
  restRides.reduce((s, r) => s + r.km, 0)
const totalPRs = spieltage.reduce(
  (s, d) => s + d.strava.reduce((a, r) => a + (r.prs ?? 0), 0),
  0,
) + restRides.reduce((a, r) => a + (r.prs ?? 0), 0)
const daysCompleted = spieltage.filter((d) => d.status === 'done').length

function matchKm(m: Match, walkConversion: boolean): number {
  if (walkConversion) {
    return parseFloat(`${m.homeScore}.${m.awayScore}`)
  }
  return parseInt(`${m.homeScore}${m.awayScore}`, 10)
}

const STATUS_CONFIG: Record<Spieltag['status'], { label: string; color: string }> = {
  done: { label: 'Done', color: 'text-ok' },
  partial: { label: 'Partial', color: 'text-warn' },
  banked: { label: 'Not completed', color: 'text-danger' },
  pending: { label: 'Pending', color: 'text-soft' },
}

export default function WmChallengePage() {
  return (
    <SubpageLayout
      title="WM Challenge 2026"
      subtitle="One World Cup. 34 match days. Every km counts."
      wide
    >
      {/* Summary in a reading column; the match days below use the full width. */}
      <div className="max-w-2xl">
        {/* Stats overview */}
        <dl className="mb-12 flex flex-wrap gap-x-8 gap-y-2 border-y border-line py-4">
          <Stat label="Covered" value={`~${Math.round(totalCovered)} km`} />
          <Stat label="Not completed" value={`${Math.round(totalTarget - totalCovered)} km`} />
          <Stat label="Days done" value={`${daysCompleted} / ${spieltage.length}`} />
          <Stat label="Strava PRs" value={String(totalPRs)} />
        </dl>

        {/* Progress bar */}
        <div className="mb-12">
          <div className="mb-2 flex items-baseline justify-between text-sm">
            <span className="text-soft">
              {Math.round(totalCovered)} / {Math.round(totalTarget)} km target
            </span>
            <span className="text-soft">
              {Math.round((totalCovered / totalTarget) * 100)}%
            </span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-panel">
            <div
              className="h-full rounded-full bg-ink transition-all"
              style={{ width: `${Math.min((totalCovered / totalTarget) * 100, 100)}%` }}
            />
          </div>
        </div>

        {/* Closing note */}
        <p className="mb-12 text-soft leading-relaxed">
          That&apos;s a wrap. The World Cup ended on July 19 with Spain beating
          Argentina 1-0 after extra time. I covered {Math.round(totalCovered)} of{' '}
          {Math.round(totalTarget)} km, which leaves{' '}
          {Math.round(totalTarget - totalCovered)} km on the table.
        </p>

        {/* Rules summary */}
        <details className="mb-12 border-y border-line">
          <summary className="cursor-pointer py-3 text-sm font-medium text-soft select-none">
            How it works
          </summary>
          <div className="border-t border-line py-3 text-sm text-soft leading-relaxed space-y-2">
            <p>
              Each day&apos;s km target comes from the previous day&apos;s World Cup scores.
              Scores are concatenated as digits: <strong>1:0</strong> = 10 km, <strong>7:1</strong> = 71 km.
            </p>
            <p>
              On walk days the score is read as a decimal instead: <strong>1:1</strong> = 1.1 km.
            </p>
            <p>
              Unfinished km are <em>banked</em> and must be cleared on a future day.
            </p>
          </div>
        </details>
      </div>

      {/* Spieltag log */}
      <section>
        <h2 className="mb-6 text-3xl font-semibold">
          Spieltag Log
        </h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,22rem),1fr))] items-start gap-x-8 gap-y-12">
          {spieltage.flatMap((day) => [
            <SpieltagCard key={day.id} day={day} />,
            ...restDays
              .filter((rest) => rest.afterSpieltag === day.id)
              .map((rest) => <RestDayCard key={`rest-${rest.number}`} day={rest} />),
          ])}
        </ul>
      </section>
    </SubpageLayout>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline gap-2">
      <dd className="text-xl font-semibold tabular-nums">{value}</dd>
      <dt className="text-soft">{label}</dt>
    </div>
  )
}

function SpieltagCard({ day }: { day: Spieltag }) {
  const config = STATUS_CONFIG[day.status]
  const totalMatchKm = day.matches.reduce((s, m) => s + matchKm(m, day.isWalkConversion), 0)

  return (
    <li className="border-t border-line pt-2">
      {/* Status banner */}
      <div className="flex flex-wrap items-baseline gap-x-3 py-3">
        <span className="text-lg font-semibold">Spieltag {day.id}</span>
        <span className={`text-sm font-semibold ${config.color}`}>{config.label}</span>
        <span className="ml-auto text-sm tabular-nums text-soft">
          {day.date}
        </span>
      </div>

      {/* Km summary bar */}
      <div className="flex items-center justify-between border-b border-line py-3">
        <div className="flex items-baseline gap-2">
          <span className="text-2xl font-bold tabular-nums text-ink">
            {day.covered}
          </span>
          <span className="text-sm text-soft">/</span>
          <span className="text-lg font-semibold tabular-nums text-soft">
            {day.target} km
          </span>
          {day.status === 'partial' && (
            <span className="ml-2 text-sm text-warn">
              {Math.round(day.target - day.covered)} km short
            </span>
          )}
        </div>
        <span className="text-sm text-soft">
          {day.type === 'bike' ? 'Ride' : 'Walk'}
        </span>
      </div>

      {/* Scoreboard */}
      <div className="border-b border-line">
        <div className="divide-y divide-line">
          {day.matches.map((m, i) => {
            const km = matchKm(m, day.isWalkConversion)
            return (
              <div key={i} className="grid grid-cols-[1fr_auto_1fr_auto] items-center gap-x-2 py-2">
                <div className="flex items-center gap-2 justify-end text-sm">
                  <span className="text-soft truncate text-right">
                    {m.homeTeam}
                  </span>
                  <span className="text-base">{m.homeFlag}</span>
                </div>
                <div className="flex items-center gap-1 px-2">
                  <span className="w-6 text-center text-base font-bold tabular-nums text-ink">
                    {m.homeScore}
                  </span>
                  <span className="text-soft text-xs font-medium">-</span>
                  <span className="w-6 text-center text-base font-bold tabular-nums text-ink">
                    {m.awayScore}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <span className="text-base">{m.awayFlag}</span>
                  <span className="text-soft truncate">
                    {m.awayTeam}
                  </span>
                </div>
                <span className="text-xs text-soft w-12 text-right tabular-nums">
                  {day.isWalkConversion ? km.toFixed(1) : km} km
                </span>
              </div>
            )
          })}
        </div>
        <div className="flex justify-end border-t border-line py-1.5">
          <span className="text-xs font-medium text-soft tabular-nums">
            = {day.isWalkConversion ? totalMatchKm.toFixed(1) : totalMatchKm} km
          </span>
        </div>
      </div>

      {/* Strava activities */}
      {day.strava.length > 0 && (
        <div className="space-y-2 py-3">
          {day.strava.map((a, i) => (
            <StravaCard key={i} activity={a} />
          ))}
        </div>
      )}

      {/* Note */}
      {day.note && (
        <div className="border-t border-line py-2.5">
          <p className="text-xs text-soft italic">
            {day.note}
          </p>
        </div>
      )}
    </li>
  )
}

function RestDayCard({ day }: { day: RestDay }) {
  return (
    <li className="border-t border-line pt-2">
      <div className="flex items-baseline gap-3 py-3">
        <span className="text-lg font-semibold">Rest Day {day.number}</span>
        <span className="ml-auto text-sm tabular-nums text-soft">
          {day.date}
        </span>
      </div>
      <div className="space-y-2 py-3">
        {day.strava.map((a, i) => (
          <StravaCard key={i} activity={a} />
        ))}
      </div>
      {day.note && (
        <div className="border-t border-line py-2.5">
          <p className="text-xs text-soft italic">
            {day.note}
          </p>
        </div>
      )}
    </li>
  )
}

function StravaCard({ activity: a }: { activity: StravaActivity }) {
  const Title = a.url ? 'a' : 'span'
  const titleProps = a.url
    ? { href: a.url, target: '_blank', rel: 'noopener noreferrer' }
    : {}

  return (
    <div className="flex items-start gap-3 py-1">
      <StravaIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#fc4c02]" />
      <div className="min-w-0 flex-1">
        <Title
          {...titleProps}
          className={`text-sm font-medium ${
            a.url
              ? 'text-accent hover:underline'
              : 'text-ink'
          }`}
        >
          {a.title}
        </Title>
        {a.note && (
          <span className="ml-2 text-xs text-soft">
            {a.note}
          </span>
        )}
        <div className="mt-1.5 flex flex-wrap gap-2">
          <StatPill label={`${a.km} km`} />
          {a.elevation != null && <StatPill label={`${a.elevation} m climbed`} />}
          {a.kcal != null && <StatPill label={`${a.kcal} kcal`} />}
          {a.prs != null && a.prs > 0 && <StatPill label={`${a.prs} PRs`} highlight />}
        </div>
      </div>
    </div>
  )
}

function StatPill({ label, highlight }: { label: string; highlight?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-sm tabular-nums ${
        highlight
          ? 'text-ink font-semibold'
          : 'text-soft'
      }`}
    >
      {label}
    </span>
  )
}

function StravaIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.066m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.169" />
    </svg>
  )
}
