import { signInWithDiscord } from '@/app/photo-challenge/actions'
import { button } from './styles'

export default function DiscordButton({ invite }: { invite?: string }) {
  return (
    <form action={signInWithDiscord}>
      {invite && <input type="hidden" name="invite" value={invite} />}
      <button type="submit" className={button}>
        Sign in with Discord
      </button>
    </form>
  )
}
