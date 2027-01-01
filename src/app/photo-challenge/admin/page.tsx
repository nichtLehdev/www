import type { Metadata } from 'next'
import { asc } from 'drizzle-orm'
import CreateInvite from '@/components/photo/CreateInvite'
import DiscordSearch from '@/components/photo/DiscordSearch'
import MonthForm from '@/components/photo/MonthForm'
import Shell from '@/components/photo/Shell'
import { muted, secondaryButton } from '@/components/photo/styles'
import { db } from '@/db'
import { user } from '@/db/schema'
import { discordIdFromEmail } from '@/lib/photo/auth'
import { listOpenInvites } from '@/lib/photo/invites'
import { listMonths } from '@/lib/photo/months'
import { listPreapprovals } from '@/lib/photo/preapprovals'
import { requireAdmin } from '@/lib/photo/session'
import { defaultDeadlines, monthName, nextMonth, toBerlinInput, ZONE } from '@/lib/photo/time'
import { removePerson, revokeInvite, setDisabled, setRole } from './actions'

export const metadata: Metadata = {
  title: 'Photo challenge admin',
  robots: { index: false },
}

const date = new Intl.DateTimeFormat('en-GB', {
  dateStyle: 'medium',
  timeStyle: 'short',
  timeZone: ZONE,
})

// The first month of the challenge.
const FIRST_MONTH = '2027-01'

const fields = (month: string, theme: string, times: ReturnType<typeof defaultDeadlines>) => ({
  month,
  theme,
  submitOpens: toBerlinInput(times.submitOpens),
  submitCloses: toBerlinInput(times.submitCloses),
  voteCloses: toBerlinInput(times.voteCloses),
})

const heading = 'mb-4 text-xl font-semibold text-ink '
const row = 'flex flex-wrap items-center justify-between gap-3 py-3'
const list = 'divide-y divide-line '

export default async function AdminPage() {
  const admin = await requireAdmin()
  const members = await db
    .select({ id: user.id, name: user.name, email: user.email, role: user.role, disabled: user.disabled })
    .from(user)
    .orderBy(asc(user.name))
  const months = await listMonths()
  // The first month without a row. A winner may already have created a later one.
  let newMonth = FIRST_MONTH
  while (months.some((m) => m.month === newMonth)) newMonth = nextMonth(newMonth)
  const used = months.map((m) => m.theme)
  // Finished months stay editable, so a wrong date can always be put right.
  const editable = [...months].reverse()
  const invites = await listOpenInvites()
  const added = await listPreapprovals()
  // Discord IDs that need no Add button.
  const known = [
    ...members.map((member) => discordIdFromEmail(member.email)),
    ...added.map((person) => person.discordId),
  ].filter((id) => id !== null)

  return (
    <Shell title="Admin" subtitle="photo challenge" current="admin" member={admin}>
      <div className="grid items-start gap-x-14 gap-y-12 lg:grid-cols-2">
        <section className="space-y-4 border-t border-line pt-6">
          <h2 className={heading}>Themes and deadlines</h2>
          <details open={editable.length === 0}>
            <summary className={`${muted} cursor-pointer`}>Add {monthName(newMonth)}</summary>
            <MonthForm key={newMonth} values={fields(newMonth, '', defaultDeadlines(newMonth))} used={used} />
          </details>
          {editable.map((m) => (
            <details key={m.month}>
              <summary className={`${muted} cursor-pointer`}>
                {monthName(m.month)}: {m.theme}
              </summary>
              <MonthForm values={fields(m.month, m.theme, m)} used={used} />
            </details>
          ))}
        </section>

        <div className="space-y-12">
          <section className="border-t border-line pt-6">
            <h2 className={heading}>Add from Discord</h2>
            <DiscordSearch known={known} />
            <ul className={`${list} mt-4`}>
              {added.map((person) => (
                <li key={person.discordId} className={row}>
                  <span className={muted}>{person.name}, has not signed in yet</span>
                  <form action={removePerson}>
                    <input type="hidden" name="id" value={person.discordId} />
                    <button type="submit" className={secondaryButton}>
                      Remove
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-line pt-6">
            <h2 className={heading}>Invite links</h2>
            <CreateInvite />
            <ul className={`${list} mt-4`}>
              {invites.map((invite) => (
                <li key={invite.id} className={row}>
                  <span className={muted}>
                    {invite.label || 'No name'}, open until {date.format(invite.expiresAt)}
                  </span>
                  <form action={revokeInvite}>
                    <input type="hidden" name="id" value={invite.id} />
                    <button type="submit" className={secondaryButton}>
                      Revoke
                    </button>
                  </form>
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-line pt-6">
            <h2 className={heading}>Members</h2>
            <ul className={list}>
              {members.map((member) => (
                <li key={member.id} className={row}>
                  <span className={muted}>
                    {member.name} ({member.role}
                    {member.disabled ? ', blocked' : ''})
                  </span>
                  {member.id !== admin.id && (
                    <div className="flex gap-2">
                      <form action={setRole}>
                        <input type="hidden" name="id" value={member.id} />
                        <input type="hidden" name="role" value={member.role === 'admin' ? 'member' : 'admin'} />
                        <button type="submit" className={secondaryButton}>
                          Make {member.role === 'admin' ? 'member' : 'admin'}
                        </button>
                      </form>
                      <form action={setDisabled}>
                        <input type="hidden" name="id" value={member.id} />
                        <input type="hidden" name="disabled" value={String(!member.disabled)} />
                        <button type="submit" className={secondaryButton}>
                          {member.disabled ? 'Unblock' : 'Block'}
                        </button>
                      </form>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </Shell>
  )
}
