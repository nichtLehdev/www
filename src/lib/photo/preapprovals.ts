import { asc, eq } from 'drizzle-orm'
import { db } from '../../db'
import { preapproval } from '../../db/schema'

export async function addPreapproval(discordId: string, name: string, createdBy: string) {
  await db.insert(preapproval).values({ discordId, name, createdBy }).onConflictDoNothing()
}

/** Removes the entry and says whether there was one, so it admits one sign-up. */
export async function claimPreapproval(discordId: string) {
  const rows = await db
    .delete(preapproval)
    .where(eq(preapproval.discordId, discordId))
    .returning({ discordId: preapproval.discordId })
  return rows.length === 1
}

export function listPreapprovals() {
  return db.select().from(preapproval).orderBy(asc(preapproval.name))
}

export async function removePreapproval(discordId: string) {
  await db.delete(preapproval).where(eq(preapproval.discordId, discordId))
}
