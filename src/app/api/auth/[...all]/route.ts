import { toNextJsHandler } from 'better-auth/next-js'
import { auth } from '@/lib/photo/auth'

export const { GET, POST } = toNextJsHandler(auth)
