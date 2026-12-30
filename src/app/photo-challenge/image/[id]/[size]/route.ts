import { get } from '@vercel/blob'
import { blobAuth } from '@/lib/photo/blob'
import { visiblePhotoPath } from '@/lib/photo/photos'
import { getMember } from '@/lib/photo/session'

export async function GET(request: Request, { params }: { params: Promise<{ id: string; size: string }> }) {
  const member = await getMember()
  const { id, size } = await params
  const notFound = new Response('Not found', { status: 404 })
  if (!member || (size !== 'web' && size !== 'thumb')) return notFound

  const path = await visiblePhotoPath(member.id, id, size)
  if (!path) return notFound

  const result = await get(path, {
    access: 'private',
    ifNoneMatch: request.headers.get('if-none-match') ?? undefined,
    ...blobAuth(),
  })
  if (!result) return notFound

  // The browser may keep a copy but has to ask again, so access is re-checked.
  const headers = {
    'Cache-Control': 'private, no-cache',
    ETag: result.blob.etag,
    'X-Content-Type-Options': 'nosniff',
  }
  if (result.statusCode === 304) return new Response(null, { status: 304, headers })
  return new Response(result.stream, { headers: { ...headers, 'Content-Type': 'image/jpeg' } })
}
