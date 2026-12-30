import { attachDatabasePool } from '@vercel/functions'
import { drizzle } from 'drizzle-orm/node-postgres'
import { Pool } from 'pg'
import * as schema from './schema'
import { strictSsl } from './url'

const pool = new Pool({ connectionString: strictSsl(process.env.DATABASE_URL) })
attachDatabasePool(pool)

export const db = drizzle(pool, { schema })
