import type { Metadata } from 'next'
import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import DiscordButton from '@/components/photo/DiscordButton'
import { muted, secondaryButton } from '@/components/photo/styles'
import { getMember } from '@/lib/photo/session'
import { signOut } from './actions'

export const metadata: Metadata = {
  title: 'Photo challenge',
  robots: { index: false },
}

export default async function PhotoChallengePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const member = await getMember()
  const { error } = await searchParams

  return (
    <SubpageLayout title="Photo challenge" subtitle="one theme, one photo, every month">
      {member ? (
        <div className="space-y-6">
          <p className={muted}>
            Signed in as {member.name}. The first theme is coming soon.
          </p>
          <div className="flex items-center gap-3">
            {member.role === 'admin' && (
              <Link href="/photo-challenge/admin" className={secondaryButton}>
                Admin
              </Link>
            )}
            <form action={signOut}>
              <button type="submit" className={secondaryButton}>
                Sign out
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {error && (
            <p role="alert" className="text-red-600 dark:text-red-400">
              Sign-in did not work. An admin has to add you or send you an invite link first.
            </p>
          )}
          <p className={muted}>
            A private monthly photo contest for friends. Ask an admin to add you or send you an invite link.
          </p>
          <DiscordButton />
        </div>
      )}
    </SubpageLayout>
  )
}
