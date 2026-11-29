import type { NextConfig } from 'next'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL

const supabaseOrigin = supabaseUrl ? new URL(supabaseUrl).origin : ''
const supabaseSocket = supabaseOrigin.replace(/^http/, 'ws')
const isDevelopment = process.env.NODE_ENV === 'development'

const liveRoomHost = process.env.LIVE_ROOM_DOMAIN ?? ''
const liveRoomOrigin = /^[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(
  liveRoomHost,
)
  ? `https://${liveRoomHost}`
  : ''
const mediaAllowlist = liveRoomOrigin ? `("${liveRoomOrigin}")` : '()'

// Sin nonce todavía: Next necesita 'unsafe-inline' para sus scripts de hidratación (plan-de-seguridad.md §8.1).
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDevelopment ? " 'unsafe-eval'" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabaseOrigin}`,
  "font-src 'self'",
  `connect-src 'self' ${supabaseOrigin} ${supabaseSocket}`,
  `frame-src https://iframe.mediadelivery.net ${liveRoomOrigin}`.trim(),
  "media-src 'self' blob:",
  "worker-src 'self' blob:",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  `form-action 'self' ${supabaseOrigin} https://accounts.google.com`,
  ...(isDevelopment ? [] : ['upgrade-insecure-requests']),
].join('; ')

const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: `camera=${mediaAllowlist}, microphone=${mediaAllowlist}, display-capture=${mediaAllowlist}, geolocation=(), payment=(), usb=(), browsing-topics=()`,
  },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
]

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  typedRoutes: true,
  images: {
    remotePatterns: supabaseUrl ? [new URL('/storage/v1/object/public/**', supabaseUrl)] : [],
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

export default nextConfig
