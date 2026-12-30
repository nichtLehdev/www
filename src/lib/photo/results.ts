import 'server-only'
import { eq, inArray, sql } from 'drizzle-orm'
import { db } from '../../db'
import { challengeMonth, photo, user, vote } from '../../db/schema'
import { getMonth, listMonths, phaseOf } from './months'
import { defaultDeadlines, nextMonth } from './time'
import { rank } from './ranking'

// Everything here names authors, so it only ever reads months whose voting is over.
async function finishedMonths() {
  return (await listMonths()).filter((m) => phaseOf(m) === 'results')
}

async function entries(months: string[]) {
  if (!months.length) return []
  return db
    .select({
      month: photo.month,
      id: photo.id,
      userId: photo.userId,
      name: user.name,
      width: photo.width,
      height: photo.height,
      takenOnPhone: photo.takenOnPhone,
      edited: photo.edited,
      points: sql<number>`coalesce(sum(${vote.points}), 0)`.mapWith(Number),
    })
    .from(photo)
    .innerJoin(user, eq(user.id, photo.userId))
    .leftJoin(vote, eq(vote.photoId, photo.id))
    .where(inArray(photo.month, months))
    .groupBy(photo.id, user.id)
}

export async function standings(month: string) {
  const row = await getMonth(month)
  if (!row || phaseOf(row) !== 'results') return null
  return { month: row, ranking: rank(await entries([month])) }
}

/** Finished months, newest first, with the names of whoever came first. */
export async function archive() {
  const months = (await finishedMonths()).reverse()
  const all = await entries(months.map((m) => m.month))
  return months.map((m) => {
    const ranking = rank(all.filter((e) => e.month === m.month))
    return { ...m, winners: ranking.filter((e) => e.place === 1 && e.points > 0) }
  })
}

export async function leaderboard() {
  const past = await archive()
  const all = await entries(past.map((m) => m.month))
  const totals = new Map<string, { userId: string; name: string; points: number; wins: number; months: number }>()
  for (const entry of all) {
    const t = totals.get(entry.userId) ?? { userId: entry.userId, name: entry.name, points: 0, wins: 0, months: 0 }
    t.points += entry.points
    t.months += 1
    if (past.some((m) => m.winners.some((w) => w.id === entry.id))) t.wins += 1
    totals.set(entry.userId, t)
  }
  return rank([...totals.values()])
}

/** Themes this person may set now: January's winner picks March, and so on. */
export async function themePicks(userId: string) {
  const months = await listMonths()
  const picks = []
  for (const won of await archive()) {
    if (!won.winners.some((w) => w.userId === userId)) continue
    const target = nextMonth(nextMonth(won.month))
    const existing = months.find((m) => m.month === target)
    const open = existing
      ? phaseOf(existing) === 'upcoming' && !existing.themeLocked
      : new Date() < defaultDeadlines(target).submitOpens
    if (open) picks.push({ month: target, theme: existing?.theme ?? '' })
  }
  return picks
}

export async function pickTheme(userId: string, month: string, theme: string) {
  if (!(await themePicks(userId)).some((p) => p.month === month)) return
  const values = { theme, themePickedBy: userId }
  await db
    .insert(challengeMonth)
    .values({ month, ...values, ...defaultDeadlines(month) })
    .onConflictDoUpdate({ target: challengeMonth.month, set: values })
}
