import type { Metadata } from 'next'
import Link from 'next/link'
import SubpageLayout from '@/components/SubpageLayout'
import DiscordButton from '@/components/photo/DiscordButton'
import { muted, secondaryButton } from '@/components/photo/styles'
import { isInviteOpen } from '@/lib/photo/invites'
import { getMember } from '@/lib/photo/session'

export const metadata: Metadata = {
  title: 'Photo challenge invite',
  robots: { index: false },
}

export default async function InvitePage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params
  const member = await getMember()
  const open = !member && (await isInviteOpen(token))

  return (
    <SubpageLayout title="Photo challenge" subtitle="you are invited">
      <div className="space-y-6">
        {open ? (
          <>
            <p className={muted}>
              Sign in with Discord to join. We store your Discord ID, name and avatar, see the{' '}
              <Link href="/datenschutz" className="underline">
                privacy policy
              </Link>
              .
            </p>
            <DiscordButton invite={token} />
          </>
        ) : (
          <>
            <p className={muted}>
              {member
                ? 'You are already a member.'
                : 'This invite link has expired or was already used. Ask for a new one.'}
            </p>
            <Link href="/photo-challenge" className={secondaryButton}>
              To the photo challenge
            </Link>
          </>
        )}
      </div>
    </SubpageLayout>
  )
}
