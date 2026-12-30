import { existsSync } from 'node:fs'
import { defineConfig } from 'drizzle-kit'
import { strictSsl } from './src/db/url'

// Next.js reads .env.local by itself; drizzle-kit does not.
if (existsSync('.env.local')) process.loadEnvFile('.env.local')

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
  out: './drizzle',
  dbCredentials: {
    // Migrations use the direct connection, not the pooler.
    url: strictSsl(process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL)!,
  },
})
