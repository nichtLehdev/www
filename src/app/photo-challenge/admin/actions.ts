'use server'

import { and, eq, ne } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { db } from '@/db'
import { session, user } from '@/db/schema'
import * as invites from '@/lib/photo/invites'
import { requireAdmin } from '@/lib/photo/session'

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
