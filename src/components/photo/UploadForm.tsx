'use client'

import { useState } from 'react'
import { finishUpload, prepareUpload } from '@/app/photo-challenge/actions'
import { MAX_UPLOAD_BYTES, UPLOAD_TYPES } from '@/lib/photo/upload-rules'
import Labels from './Labels'
import { button, muted } from './styles'

export default function UploadForm({ month, replacing }: { month: string; replacing: boolean }) {
  const [status, setStatus] = useState('')
  const [error, setError] = useState('')
  const [chosen, setChosen] = useState<{ name: string; url: string } | null>(null)

  function choose(file: File | undefined) {
    if (chosen) URL.revokeObjectURL(chosen.url)
    setChosen(file ? { name: file.name, url: URL.createObjectURL(file) } : null)
    setError('')
  }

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
      choose(undefined)
    } catch (cause) {
      console.error(cause)
      setError('The upload failed. Please try again.')
    } finally {
      setStatus('')
    }
  }

  return (
    <form onSubmit={upload} className="space-y-4">
      {/* The input covers the whole area, so a click or a dropped file both reach it. */}
      <div className="relative flex min-h-48 flex-col items-center justify-center gap-3 rounded-sm border border-dashed border-line p-4 text-center transition-colors hover:border-ink hover:bg-panel has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-3 has-[:focus-visible]:outline-accent">
        {chosen && (
          // eslint-disable-next-line @next/next/no-img-element -- a local preview of the chosen file
          <img
            key={chosen.url}
            src={chosen.url}
            alt=""
            // Some browsers cannot draw HEIC. The file name below still shows.
            onError={(event) => (event.currentTarget.hidden = true)}
            className="max-h-64 max-w-full rounded-sm"
          />
        )}
        <span className="break-all text-lg font-semibold">
          {chosen ? chosen.name : replacing ? 'Choose another photo' : 'Choose your photo'}
        </span>
        {!chosen && <span className="text-sm text-soft">or drop it here. JPEG, PNG, WebP or HEIC, up to 50 MB.</span>}
        <input
          type="file"
          name="photo"
          aria-label="Photo"
          // Without HEIC in this list, iPhones hand over a JPEG with correct colours.
          accept={Object.keys(UPLOAD_TYPES).filter((t) => !t.startsWith('image/hei')).join(',')}
          onChange={(event) => choose(event.target.files?.[0])}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
        />
      </div>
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
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
    </form>
  )
}
