import 'server-only'
import { createHash } from 'node:crypto'
import { and, eq } from 'drizzle-orm'
import { db } from '../../db'
import { photo, vote } from '../../db/schema'
import { getMonth, phaseOf } from './months'

export const POINTS = [3, 2, 1] as const

/** What a voter may know about a photo. Nothing here points to its author. */
export type BallotPhoto = {
  id: string
  width: number
  height: number
  takenOnPhone: boolean
  edited: boolean
  own: boolean
}

/** An error whose message is meant for the voter. */
export class VoteError extends Error {}

const entries = (month: string) =>
  db
    .select({
      id: photo.id,
      userId: photo.userId,
      width: photo.width,
      height: photo.height,
      takenOnPhone: photo.takenOnPhone,
      edited: photo.edited,
    })
    .from(photo)
    .where(eq(photo.month, month))

/** The month's photos in an order that is random per voter but stays the same. */
export async function ballot(month: string, voterId: string): Promise<BallotPhoto[]> {
  const key = (id: string) => createHash('sha256').update(`${voterId}:${id}`).digest('hex')
  const rows = await entries(month)
  return rows
    .map(({ userId, ...rest }) => ({ ...rest, own: userId === voterId }))
    .sort((a, b) => key(a.id).localeCompare(key(b.id)))
}

export async function myVotes(month: string, voterId: string) {
  const rows = await db
    .select({ photoId: vote.photoId, points: vote.points })
    .from(vote)
    .where(and(eq(vote.month, month), eq(vote.voterId, voterId)))
  return Object.fromEntries(rows.map((r) => [r.photoId, r.points])) as Record<string, number>
}

/** Replaces the voter's ballot. `picks` lists photo IDs from first to third place. */
export async function castVotes(month: string, voterId: string, picks: string[]) {
  const row = await getMonth(month)
  if (!row || phaseOf(row) !== 'vote') throw new VoteError('Voting for this month is not open.')

  const photos = await entries(month)
  const others = new Set(photos.filter((p) => p.userId !== voterId).map((p) => p.id))
  const needed = Math.min(POINTS.length, others.size)
  if (needed === 0) throw new VoteError('There is nothing to vote on.')
  if (picks.length !== needed || new Set(picks).size !== picks.length || !picks.every((id) => others.has(id))) {
    throw new VoteError(`Pick ${needed} different photos that are not yours.`)
  }

  await db.transaction(async (tx) => {
    await tx.delete(vote).where(and(eq(vote.month, month), eq(vote.voterId, voterId)))
    await tx
      .insert(vote)
      .values(picks.map((photoId, i) => ({ month, voterId, photoId, points: POINTS[i] })))
  })
}
