import SubpageLayout from '@/components/SubpageLayout'
import DiscordButton from '../DiscordButton'
import HowItWorks from './HowItWorks'

export default function SignedOut({ error }: { error: boolean }) {
  return (
    <SubpageLayout title="Photo challenge" subtitle="one theme, one photo, every month" wide>
      <div className="max-w-3xl space-y-8">
        <HowItWorks />
        {error && (
          <p role="alert" className="text-danger">
            Sign-in did not work. An admin has to add you or send you an invite link first.
          </p>
        )}
        <p className="leading-relaxed text-soft">
          A private monthly photo contest for friends. Ask an admin to add you or send you an invite link.
        </p>
        <DiscordButton />
      </div>
    </SubpageLayout>
  )
}
