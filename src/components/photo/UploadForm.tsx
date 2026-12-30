'use client'

import { useState } from 'react'
import { finishUpload, prepareUpload } from '@/app/photo-challenge/actions'
import { MAX_UPLOAD_BYTES, UPLOAD_TYPES } from '@/lib/photo/upload-rules'
import Labels from './Labels'
import { button, muted } from './styles'

export default function UploadForm({ month, replacing }: { month: string; replacing: boolean }) {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const file = data.get('photo') as File
    // Some browsers give HEIC files no type, so fall back to the file name.
    const type = file.type || (/\.hei[cf]$/i.test(file.name) ? 'image/heic' : '')
    setError('')
    if (!file.size) return setError('Choose a photo first.')
    if (file.size > MAX_UPLOAD_BYTES) return setError('That file is larger than 50 MB.')

    try {
      setStatus('Uploading…')
      const target = await prepareUpload(month, type)
      if ('error' in target) return setError(target.error)
      const response = await fetch(target.url, { method: 'PUT', body: file, headers: { 'x-content-type': type } })
      if (!response.ok) throw new Error(`Upload failed with ${response.status}`)
      setStatus('Processing…')
      const result = await finishUpload(target.pathname, {
        takenOnPhone: data.has('takenOnPhone'),
        edited: data.has('edited'),
      })
      if ('error' in result) return setError(result.error)
      form.reset()
    } catch (cause) {
      console.error(cause)
      setError('The upload failed. Please try again.')
    } finally {
      setStatus('')
    }
  }

  return (
    <form onSubmit={upload} className="space-y-3">
      <input
        type="file"
        name="photo"
        aria-label="Photo"
        // Without HEIC in this list, iPhones hand over a JPEG with correct colours.
        accept={Object.keys(UPLOAD_TYPES).filter((t) => !t.startsWith('image/hei')).join(',')}
        className={`block w-full text-sm ${muted}`}
      />
      <div className="flex flex-wrap gap-4">
        <Labels />
      </div>
      <div className="flex items-center gap-3">
        <button type="submit" disabled={status !== ''} className={button}>
          {replacing ? 'Replace photo' : 'Submit photo'}
        </button>
        <span role="status" className={muted}>
          {status}
        </span>
      </div>
      {error && (
        <p role="alert" className="text-red-600 dark:text-red-400">
          {error}
        </p>
      )}
    </form>
  )
}
