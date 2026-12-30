'use server'

import { and, eq, ne } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { db } from '@/db'
import { challengeMonth, session, user } from '@/db/schema'
import { getPerson, listPeople, type DiscordPerson } from '@/lib/photo/discord'
import * as invites from '@/lib/photo/invites'
import * as preapprovals from '@/lib/photo/preapprovals'
import { requireAdmin } from '@/lib/photo/session'
import { fromBerlinInput } from '@/lib/photo/time'

const PATH = '/photo-challenge/admin'

export async function createInvite(_: string | null, formData: FormData) {
  const admin = await requireAdmin()
  const label = String(formData.get('label') ?? '').trim().slice(0, 80)
  const token = await invites.createInvite(label, admin.id)
  const h = await headers()
  const origin = process.env.BETTER_AUTH_URL ?? `https://${h.get('host')}`
  revalidatePath(PATH)
  return `${origin}/photo-challenge/invite/${token}`
}

export async function revokeInvite(formData: FormData) {
  await requireAdmin()
  await invites.revokeInvite(String(formData.get('id')))
  revalidatePath(PATH)
}

// Admins cannot change their own account, so one admin always remains.
export async function setRole(formData: FormData) {
  const admin = await requireAdmin()
  const role = formData.get('role') === 'admin' ? 'admin' : 'member'
  await db
    .update(user)
    .set({ role })
    .where(and(eq(user.id, String(formData.get('id'))), ne(user.id, admin.id)))
  revalidatePath(PATH)
}

export async function setDisabled(formData: FormData) {
  const admin = await requireAdmin()
  const id = String(formData.get('id'))
  if (id === admin.id) return
  const disabled = formData.get('disabled') === 'true'
  await db.update(user).set({ disabled }).where(eq(user.id, id))
  if (disabled) await db.delete(session).where(eq(session.userId, id))
  revalidatePath(PATH)
}

export async function listDiscordPeople(): Promise<{ people: DiscordPerson[] } | { error: string }> {
  await requireAdmin()
  try {
    return { people: await listPeople() }
  } catch (error) {
    console.error(error)
    return { error: 'Could not load the Discord members. Check the bot token and server ID.' }
  }
}

export async function addPerson(formData: FormData) {
  const admin = await requireAdmin()
  // Only the ID comes from the browser. The name is looked up again.
  const person = await getPerson(String(formData.get('id')))
  if (person) await preapprovals.addPreapproval(person.id, person.name, admin.id)
  revalidatePath(PATH)
}

export async function removePerson(formData: FormData) {
  await requireAdmin()
  await preapprovals.removePreapproval(String(formData.get('id')))
  revalidatePath(PATH)
}

export async function saveMonth(_: string | null, formData: FormData) {
  await requireAdmin()
  const month = String(formData.get('month'))
  const theme = String(formData.get('theme') ?? '').trim().slice(0, 100)
  const [submitOpens, submitCloses, voteCloses] = ['submitOpens', 'submitCloses', 'voteCloses'].map((name) =>
    fromBerlinInput(String(formData.get(name))),
  )
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month) || !theme) return 'Enter a theme.'
  if (!submitOpens || !submitCloses || !voteCloses) return 'Enter all three times.'
  if (submitOpens >= submitCloses || submitCloses >= voteCloses) return 'The three times must be in order.'

  // Changing a theme the winner chose is an override, so they cannot set it back.
  const [before] = await db.select().from(challengeMonth).where(eq(challengeMonth.month, month))
  const themeLocked = Boolean(before && (before.themeLocked || (before.themePickedBy && before.theme !== theme)))

  const values = { theme, themeLocked, submitOpens, submitCloses, voteCloses }
  await db
    .insert(challengeMonth)
    .values({ month, ...values })
    .onConflictDoUpdate({ target: challengeMonth.month, set: values })
  revalidatePath(PATH)
  revalidatePath('/photo-challenge')
  return 'Saved.'
}
