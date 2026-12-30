import { asc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { challengeMonth } from '../../db/schema'

export type Month = typeof challengeMonth.$inferSelect
export type Phase = 'upcoming' | 'submit' | 'vote' | 'results'

export function phaseOf(month: Month, now = new Date()): Phase {
  if (now < month.submitOpens) return 'upcoming'
  if (now < month.submitCloses) return 'submit'
  if (now < month.voteCloses) return 'vote'
  return 'results'
}

export const listMonths = () => db.select().from(challengeMonth).orderBy(asc(challengeMonth.month))

export async function getMonth(month: string) {
  const [row] = await db.select().from(challengeMonth).where(eq(challengeMonth.month, month))
  return row
}
