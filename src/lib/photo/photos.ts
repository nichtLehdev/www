import 'server-only'
import { randomBytes } from 'node:crypto'
import { del, get, issueSignedToken, presignUrl, put } from '@vercel/blob'
import { and, eq } from 'drizzle-orm'
import { db } from '../../db'
import { pendingUpload, photo } from '../../db/schema'
import { blobAuth } from './blob'
import { getMonth, phaseOf } from './months'
import { makeCopies } from './process'
import { MAX_UPLOAD_BYTES, UPLOAD_TYPES } from './upload-rules'

const random = () => randomBytes(16).toString('base64url')

/** An error whose message is meant for the person uploading. */
export class UploadError extends Error {}

async function requireSubmitPhase(month: string) {
  const row = await getMonth(month)
  if (!row || phaseOf(row) !== 'submit') throw new UploadError('Submissions for this month are closed.')
}

export const removeBlobs = async (paths: string[]) => {
  if (paths.length) await del(paths, blobAuth())
}

/** Allows one upload of one file to one path for ten minutes. */
export async function prepareUpload(userId: string, month: string, contentType: string) {
  const extension = UPLOAD_TYPES[contentType]
  if (!extension) throw new UploadError('Please choose a JPEG, PNG, WebP or HEIC photo.')
  await requireSubmitPhase(month)

  // Clear out this person's earlier attempts that never finished.
  const stale = await db.delete(pendingUpload).where(eq(pendingUpload.userId, userId)).returning()
  await removeBlobs(stale.map((s) => s.pathname))

  const pathname = `incoming/${random()}.${extension}`
  await db.insert(pendingUpload).values({ pathname, userId, month })

  const validUntil = Date.now() + 10 * 60 * 1000
  const limits = { allowedContentTypes: [contentType], maximumSizeInBytes: MAX_UPLOAD_BYTES }
  const token = await issueSignedToken({ pathname, operations: ['put'], validUntil, ...limits, ...blobAuth() })
  const { presignedUrl } = await presignUrl(token, {
    operation: 'put',
    pathname,
    access: 'private',
    validUntil,
    ...limits,
  })
  return { url: presignedUrl, pathname }
}

/** Turns a finished upload into the kept copies and deletes the original. */
export async function processUpload(
  userId: string,
  pathname: string,
  labels: { takenOnPhone: boolean; edited: boolean },
) {
  const [pending] = await db
    .select()
    .from(pendingUpload)
    .where(and(eq(pendingUpload.pathname, pathname), eq(pendingUpload.userId, userId)))
  if (!pending) throw new UploadError('This upload is not known. Please try again.')

  const paths: string[] = []
  try {
    await requireSubmitPhase(pending.month)
    const original = await get(pathname, { access: 'private', useCache: false, ...blobAuth() })
    if (!original?.stream) throw new UploadError('The upload did not arrive. Please try again.')
    if (original.blob.size > MAX_UPLOAD_BYTES) throw new UploadError('That file is larger than 50 MB.')
    const file = Buffer.from(await new Response(original.stream).arrayBuffer())

    const copies = await makeCopies(file).catch((error) => {
      console.error(error)
      throw new UploadError('That file could not be read as a photo.')
    })

    const id = random()
    const webPath = `photos/${id}/web.jpg`
    const thumbPath = `photos/${id}/thumb.jpg`
    paths.push(webPath, thumbPath)
    const options = { access: 'private' as const, contentType: 'image/jpeg', addRandomSuffix: false, ...blobAuth() }
    await Promise.all([put(webPath, copies.web, options), put(thumbPath, copies.thumb, options)])

    // Processing takes a while, so check the deadline again before saving.
    await requireSubmitPhase(pending.month)
    const replaced = await db.transaction(async (tx) => {
      const old = await tx
        .delete(photo)
        .where(and(eq(photo.month, pending.month), eq(photo.userId, userId)))
        .returning()
      await tx.insert(photo).values({
        id,
        month: pending.month,
        userId,
        webPath,
        thumbPath,
        width: copies.width,
        height: copies.height,
        ...labels,
      })
      return old
    })
    paths.length = 0
    await removeBlobs(replaced.flatMap((p) => [p.webPath, p.thumbPath]))
  } finally {
    // On success paths is empty. The original goes either way.
    await removeBlobs([...paths, pathname])
    await db.delete(pendingUpload).where(eq(pendingUpload.pathname, pathname))
  }
}

export async function getOwnPhoto(userId: string, month: string) {
  const [row] = await db
    .select({ id: photo.id, takenOnPhone: photo.takenOnPhone, edited: photo.edited })
    .from(photo)
    .where(and(eq(photo.userId, userId), eq(photo.month, month)))
  return row
}

export async function setLabels(userId: string, month: string, labels: { takenOnPhone: boolean; edited: boolean }) {
  await requireSubmitPhase(month)
  await db.update(photo).set(labels).where(and(eq(photo.userId, userId), eq(photo.month, month)))
}

/** The stored path of an image, but only if this person may see it now. */
export async function visiblePhotoPath(userId: string, id: string, size: 'web' | 'thumb') {
  const [row] = await db.select().from(photo).where(eq(photo.id, id))
  if (!row) return null
  if (row.userId !== userId) {
    const month = await getMonth(row.month)
    const phase = month && phaseOf(month)
    if (phase !== 'vote' && phase !== 'results') return null
  }
  return size === 'web' ? row.webPath : row.thumbPath
}
