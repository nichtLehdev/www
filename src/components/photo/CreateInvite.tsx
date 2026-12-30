'use client'

import { useActionState } from 'react'
import { createInvite } from '@/app/photo-challenge/admin/actions'
import { button, input, muted } from './styles'

export default function CreateInvite() {
  const [link, action, pending] = useActionState(createInvite, null)

  return (
    <div className="space-y-3">
      <form action={action} className="flex gap-3">
        <input name="label" placeholder="Who is it for?" aria-label="Who is it for?" maxLength={80} className={input} />
        <button type="submit" disabled={pending} className={`${button} shrink-0`}>
          Create invite
        </button>
      </form>
      {link && (
        <div className="space-y-1">
          <p className={muted}>Copy this link now. It works once, for 7 days, and is not shown again.</p>
          <input
            readOnly
            value={link}
            aria-label="Invite link"
            className={`${input} font-mono`}
            onFocus={(e) => e.currentTarget.select()}
          />
        </div>
      )}
    </div>
  )
}
