import 'server-only'

// Reads our Discord server's member list with a bot that has no permissions.
export type DiscordPerson = { id: string; name: string; username: string; avatar: string }

type GuildMember = {
  nick?: string | null
  avatar?: string | null
  user: {
    id: string
    username: string
    global_name?: string | null
    avatar?: string | null
    bot?: boolean
  }
}

async function guild<T>(path: string): Promise<T> {
  const { DISCORD_BOT_TOKEN: token, DISCORD_GUILD_ID: guildId } = process.env
  if (!token || !guildId) throw new Error('Discord bot is not configured')
  const res = await fetch(`https://discord.com/api/v10/guilds/${guildId}${path}`, {
    headers: { authorization: `Bot ${token}`, 'user-agent': 'DiscordBot (photo-challenge, 1.0)' },
    cache: 'no-store',
  })
  if (!res.ok) throw new Error(`Discord answered ${res.status}`)
  return res.json() as Promise<T>
}

const avatarUrl = ({ user }: GuildMember) =>
  user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=64`
    : `https://cdn.discordapp.com/embed/avatars/${Number((BigInt(user.id) >> BigInt(22)) % BigInt(6))}.png`

const toPerson = (member: GuildMember): DiscordPerson => ({
  id: member.user.id,
  name: member.nick || member.user.global_name || member.user.username,
  username: member.user.username,
  avatar: avatarUrl(member),
})

/** Everyone in the server except bots. One page covers up to 1000 members. */
export async function listPeople() {
  const members = await guild<GuildMember[]>('/members?limit=1000')
  return members
    .filter((m) => !m.user.bot)
    .map(toPerson)
    .sort((a, b) => a.name.localeCompare(b.name))
}

export async function getPerson(id: string) {
  if (!/^\d{17,20}$/.test(id)) return null
  const member = await guild<GuildMember>(`/members/${id}`)
  return member.user.bot ? null : toPerson(member)
}
