import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  // Loads its WebAssembly decoder at run time, so it must not be bundled.
  serverExternalPackages: ['heic-decode', 'libheif-js'],
  images: {
    qualities: [85],
  },
  // Old addresses of pages that are now sections of another page.
  async redirects() {
    const chapters = [
      ['/software', 'software'],
      ['/career', 'software'],
      ['/trumpet', 'trumpet'],
      ['/biking', 'biking'],
      ['/photography', 'photography'],
    ].map(([source, id]) => ({ source, destination: `/#${id}`, permanent: false }))
    const leaderboard = '/photo-challenge/archive#leaderboard'
    return [...chapters, { source: '/photo-challenge/leaderboard', destination: leaderboard, permanent: false }]
  },
}

export default nextConfig
