import { createHash, randomBytes, randomUUID } from 'node:crypto'
import { and, desc, eq, gt, isNull } from 'drizzle-orm'
import { db } from '../../db'
import { invite } from '../../db/schema'

const VALID_DAYS = 7

// Only the hash is stored, so a database leak does not leak usable links.
const hash = (token: string) => createHash('sha256').update(token).digest('hex')

const stillOpen = (token: string) =>
  and(eq(invite.tokenHash, hash(token)), isNull(invite.usedAt), gt(invite.expiresAt, new Date()))

export async function createInvite(label: string, createdBy: string) {
  const token = randomBytes(32).toString('base64url')
  await db.insert(invite).values({
    id: randomUUID(),
    tokenHash: hash(token),
    label,
    createdBy,
    expiresAt: new Date(Date.now() + VALID_DAYS * 24 * 60 * 60 * 1000),
  })
  return token
}

export async function isInviteOpen(token: string) {
  const rows = await db.select({ id: invite.id }).from(invite).where(stillOpen(token))
  return rows.length > 0
}

/** Marks the invite as used. A single UPDATE, so two sign-ups cannot share it. */
export async function claimInvite(token: string) {
  const rows = await db
    .update(invite)
    .set({ usedAt: new Date() })
    .where(stillOpen(token))
    .returning({ id: invite.id })
  return rows.length === 1
}

export async function recordInviteUser(token: string, userId: string) {
  await db.update(invite).set({ usedBy: userId }).where(eq(invite.tokenHash, hash(token)))
}

export function listOpenInvites() {
  return db
    .select({ id: invite.id, label: invite.label, expiresAt: invite.expiresAt })
    .from(invite)
    .where(and(isNull(invite.usedAt), gt(invite.expiresAt, new Date())))
    .orderBy(desc(invite.createdAt))
}

export async function revokeInvite(id: string) {
  await db.delete(invite).where(and(eq(invite.id, id), isNull(invite.usedAt)))
}
