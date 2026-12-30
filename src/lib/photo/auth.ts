import { betterAuth } from 'better-auth'
import { drizzleAdapter } from 'better-auth/adapters/drizzle'
import { getOAuthState } from 'better-auth/api'
import { nextCookies } from 'better-auth/next-js'
import { eq } from 'drizzle-orm'
import { db } from '../../db'
import * as schema from '../../db/schema'
import { claimInvite, recordInviteUser } from './invites'
import { claimPreapproval } from './preapprovals'

// Discord is the only way in. We ask for no email address, but Better Auth
// needs one per user, so each account gets a placeholder built from its
// Discord ID. Users cannot change it.
const EMAIL_DOMAIN = '@discord.placeholder.invalid'

export const discordIdFromEmail = (email: string) =>
  email.endsWith(EMAIL_DOMAIN) ? email.slice(0, -EMAIL_DOMAIN.length) : null

const isBootstrapAdmin = (email: string) => {
  const adminId = process.env.ADMIN_DISCORD_ID
  return Boolean(adminId) && discordIdFromEmail(email) === adminId
}

const noTokens = {
  accessToken: null,
  refreshToken: null,
  idToken: null,
  accessTokenExpiresAt: null,
  refreshTokenExpiresAt: null,
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
    transaction: true,
  }),
  socialProviders: {
    discord: {
      clientId: process.env.DISCORD_CLIENT_ID ?? '',
      clientSecret: process.env.DISCORD_CLIENT_SECRET ?? '',
      disableDefaultScope: true,
      scope: ['identify'],
      overrideUserInfoOnSignIn: true,
      mapProfileToUser: (profile) => ({
        email: `${profile.id}${EMAIL_DOMAIN}`,
        emailVerified: false,
      }),
    },
  },
  user: {
    additionalFields: {
      role: { type: 'string', required: true, defaultValue: 'member', input: false },
      disabled: { type: 'boolean', required: true, defaultValue: false, input: false },
    },
  },
  account: {
    accountLinking: { enabled: false },
    updateAccountOnSignIn: false,
  },
  databaseHooks: {
    user: {
      create: {
        // The invite check. Every new account passes through here.
        before: async (user) => {
          if (isBootstrapAdmin(user.email)) {
            return { data: { ...user, role: 'admin' } }
          }
          const discordId = discordIdFromEmail(user.email)
          if (discordId && (await claimPreapproval(discordId))) {
            return { data: { ...user, role: 'member' } }
          }
          const state = await getOAuthState<{ invite?: unknown }>()
          const token = state?.invite
          if (typeof token !== 'string' || !(await claimInvite(token))) {
            return false // Better Auth redirects back with ?error=
          }
          return { data: { ...user, role: 'member' } }
        },
        after: async (user) => {
          const state = await getOAuthState<{ invite?: unknown }>()
          if (typeof state?.invite === 'string') {
            await recordInviteUser(state.invite, user.id)
          }
        },
      },
    },
    account: {
      // We never call Discord on a user's behalf, so no tokens are kept.
      create: { before: async (account) => ({ data: { ...account, ...noTokens } }) },
    },
    session: {
      create: {
        before: async (session) => {
          const [user] = await db
            .select({ disabled: schema.user.disabled })
            .from(schema.user)
            .where(eq(schema.user.id, session.userId))
          if (user?.disabled) return false
        },
      },
    },
  },
  disabledPaths: [
    '/update-user',
    '/update-session',
    '/link-social',
    '/unlink-account',
    '/change-email',
    '/delete-user',
    '/get-access-token',
    '/refresh-token',
    '/account-info',
  ],
  rateLimit: { storage: 'database' },
  onAPIError: { errorURL: '/photo-challenge' },
  plugins: [nextCookies()], // must stay last
})
