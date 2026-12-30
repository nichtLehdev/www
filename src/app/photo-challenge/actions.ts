'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/photo/auth'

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
