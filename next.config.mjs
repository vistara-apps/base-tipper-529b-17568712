/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'ipfs.io',
      'cloudflare-ipfs.com',
      'arweave.net',
      'gateway.pinata.cloud',
      'i.imgur.com',
      'avatars.githubusercontent.com',
    ],
  },
  webpack: (config) => {
    config.resolve.fallback = { fs: false, net: false, tls: false }
    return config
  },
}

export default nextConfig

