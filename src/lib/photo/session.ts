import 'server-only'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { cache } from 'react'
import { auth } from './auth'

// Call one of these in every page, server action, route handler and image
// request that shows or changes photo-challenge data. Role and disabled
// state are read from the database on each request.
export const getMember = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() })
  return session && !session.user.disabled ? session.user : null
})

export async function requireMember() {
  const member = await getMember()
  if (!member) redirect('/photo-challenge')
  return member
}

export async function requireAdmin() {
  const member = await requireMember()
  if (member.role !== 'admin') redirect('/photo-challenge')
  return member
}
