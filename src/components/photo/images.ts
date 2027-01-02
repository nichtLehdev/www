/** Challenge photos are private and served behind a session check. */
export const photoSrc = (id: string, size: 'web' | 'thumb') => `/photo-challenge/image/${id}/${size}`

export const labelsText = (photo: { takenOnPhone: boolean; edited: boolean }) =>
  [photo.takenOnPhone && 'phone', photo.edited && 'edited'].filter(Boolean).join(', ')
