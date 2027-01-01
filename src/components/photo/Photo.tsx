import { photoSrc } from './images'

/** A challenge photo. The classes decide its box; `contain` keeps the whole frame visible. */
export default function Photo({
  id,
  size = 'web',
  alt,
  eager = false,
  className,
}: {
  id: string
  size?: 'web' | 'thumb'
  alt: string
  eager?: boolean
  className?: string
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- private image behind a session check
    <img src={photoSrc(id, size)} alt={alt} loading={eager ? 'eager' : 'lazy'} className={className} />
  )
}
