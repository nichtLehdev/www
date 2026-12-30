'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/photo/auth'
import * as photos from '@/lib/photo/photos'
import { pickTheme } from '@/lib/photo/results'
import { requireMember } from '@/lib/photo/session'
import * as votes from '@/lib/photo/votes'
import { revalidatePath } from 'next/cache'

export async function signInWithDiscord(formData: FormData) {
  const invite = formData.get('invite')
  const { url } = await auth.api.signInSocial({
    body: {
      provider: 'discord',
      callbackURL: '/photo-challenge',
      errorCallbackURL: '/photo-challenge',
      // Read back by the invite check after Discord redirects to us.
      additionalData: typeof invite === 'string' ? { invite } : undefined,
    },
    headers: await headers(),
  })
  if (url) redirect(url)
}

export async function signOut() {
  await auth.api.signOut({ headers: await headers() })
  redirect('/photo-challenge')
}

type Labels = { takenOnPhone: boolean; edited: boolean }

// Errors come back as text, because thrown messages are hidden in production.
async function report<T>(work: () => Promise<T>): Promise<T | { error: string }> {
  try {
    return await work()
  } catch (error) {
    if (error instanceof photos.UploadError || error instanceof votes.VoteError) return { error: error.message }
    console.error(error)
    return { error: 'Something went wrong. Please try again.' }
  }
}

export async function prepareUpload(month: string, contentType: string) {
  const member = await requireMember()
  return report(() => photos.prepareUpload(member.id, String(month), String(contentType)))
}

export async function finishUpload(pathname: string, labels: Labels) {
  const member = await requireMember()
  return report(async () => {
    await photos.processUpload(member.id, String(pathname), {
      takenOnPhone: labels.takenOnPhone === true,
      edited: labels.edited === true,
    })
    revalidatePath('/photo-challenge')
    return { done: true }
  })
}

export async function saveLabels(formData: FormData) {
  const member = await requireMember()
  await report(() =>
    photos.setLabels(member.id, String(formData.get('month')), {
      takenOnPhone: formData.has('takenOnPhone'),
      edited: formData.has('edited'),
    }),
  )
  revalidatePath('/photo-challenge')
}

export async function submitVotes(month: string, picks: string[]) {
  const member = await requireMember()
  return report(async () => {
    await votes.castVotes(String(month), member.id, Array.isArray(picks) ? picks.map(String) : [])
    revalidatePath('/photo-challenge')
    return { done: true }
  })
}

export async function saveTheme(formData: FormData) {
  const member = await requireMember()
  const theme = String(formData.get('theme') ?? '').trim().slice(0, 100)
  if (theme) await pickTheme(member.id, String(formData.get('month')), theme)
  revalidatePath('/photo-challenge')
}
