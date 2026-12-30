import 'server-only'

// Vercel prefixed our store's variables with PHOTO_CHALLENGE_. In production the
// SDK signs in with the project's OIDC token and only needs the store ID; on a
// developer machine it uses the dev store's read-write token.
export function blobAuth() {
  const token =
    process.env.PHOTO_CHALLENGE_DEV_READ_WRITE_TOKEN ??
    process.env.PHOTO_CHALLENGE_READ_WRITE_TOKEN ??
    process.env.BLOB_READ_WRITE_TOKEN
  if (token) return { token }
  return {
    storeId:
      process.env.PHOTO_CHALLENGE_STORE_ID ??
      process.env.PHOTO_CHALLENGE_BLOB_STORE_ID ??
      process.env.BLOB_STORE_ID,
  }
}
