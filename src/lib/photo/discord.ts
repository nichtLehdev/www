import 'server-only'

// Looks people up in our Discord server with a bot that has no permissions.
export type DiscordPerson = { id: string; name: string; username: string }

type GuildMember = {
  nick?: string | null
  user: { id: string; username: string; global_name?: string | null; bot?: boolean }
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

const toPerson = ({ nick, user }: GuildMember): DiscordPerson => ({
  id: user.id,
  name: nick || user.global_name || user.username,
  username: user.username,
})

export async function searchPeople(query: string) {
  const params = new URLSearchParams({ query, limit: '10' })
  const members = await guild<GuildMember[]>(`/members/search?${params}`)
  return members.filter((m) => !m.user.bot).map(toPerson)
}

export async function getPerson(id: string) {
  if (!/^\d{17,20}$/.test(id)) return null
  const member = await guild<GuildMember>(`/members/${id}`)
  return member.user.bot ? null : toPerson(member)
}
