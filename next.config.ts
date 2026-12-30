import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  transpilePackages: ['three'],
  // Loads its WebAssembly decoder at run time, so it must not be bundled.
  serverExternalPackages: ['heic-decode', 'libheif-js'],
  images: {
    qualities: [85],
  },
}

export default nextConfig
