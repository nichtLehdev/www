import 'server-only'
import decodeHeic from 'heic-decode'
import sharp from 'sharp'

// sharp's prebuilt libvips cannot read HEIC (HEVC), so those go through libheif.
const HEIC_BRANDS = ['heic', 'heix', 'hevc', 'hevx', 'heim', 'heis', 'mif1', 'msf1']

export function isHeic(file: Buffer) {
  return file.toString('latin1', 4, 8) === 'ftyp' && HEIC_BRANDS.includes(file.toString('latin1', 8, 12))
}

const MAX_PIXELS = 150_000_000

async function open(file: Buffer) {
  if (!isHeic(file)) return sharp(file, { limitInputPixels: MAX_PIXELS })
  const { data, width, height } = await decodeHeic({ buffer: file })
  if (width * height > MAX_PIXELS) throw new Error('Image is too large')
  return sharp(Buffer.from(data), { raw: { width, height, channels: 4 } }).removeAlpha()
}

/**
 * Makes the two copies we keep. sharp writes no EXIF, GPS or XMP data unless
 * asked to, converts to sRGB, and rotate() applies the camera orientation first.
 */
export async function makeCopies(file: Buffer) {
  const source = await open(file)
  const web = await source
    .rotate()
    .resize(2560, 2560, { fit: 'inside', withoutEnlargement: true })
    .flatten({ background: '#ffffff' })
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer({ resolveWithObject: true })
  const thumb = await sharp(web.data)
    .resize(600, 600, { fit: 'inside', withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer()
  return { web: web.data, thumb, width: web.info.width, height: web.info.height }
}
