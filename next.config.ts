import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  // Loads its WebAssembly decoder at run time, so it must not be bundled.
  serverExternalPackages: ['heic-decode', 'libheif-js'],
  images: {
    qualities: [85],
  },
  // These pages are now sections of the home page.
  async redirects() {
    return [
      ['/software', 'software'],
      ['/career', 'software'],
      ['/trumpet', 'trumpet'],
      ['/biking', 'biking'],
      ['/photography', 'photography'],
    ].map(([source, id]) => ({ source, destination: `/#${id}`, permanent: false }))
  },
}

export default nextConfig
