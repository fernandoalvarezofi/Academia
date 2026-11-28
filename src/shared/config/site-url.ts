import 'server-only'
import { optionalString, requiredUrl } from './schema-helpers'

const DEVELOPMENT_SITE_URL = 'http://localhost:3000'

let cachedSiteUrl: string | undefined

function resolveSiteUrl(): string {
  const configured = optionalString.parse(process.env.NEXT_PUBLIC_SITE_URL)
  if (configured) return configured

  const vercelHost =
    optionalString.parse(process.env.VERCEL_PROJECT_PRODUCTION_URL) ??
    optionalString.parse(process.env.VERCEL_URL)
  if (vercelHost) return `https://${vercelHost}`

  if (process.env.NODE_ENV === 'development') return DEVELOPMENT_SITE_URL

  throw new Error(
    'URL del sitio no configurada: definir NEXT_PUBLIC_SITE_URL fuera de desarrollo y de Vercel',
  )
}

export function getSiteUrl(): URL {
  if (!cachedSiteUrl) {
    const result = requiredUrl.safeParse(resolveSiteUrl())
    if (!result.success) throw new Error('URL del sitio inválida en NEXT_PUBLIC_SITE_URL')
    cachedSiteUrl = result.data
  }
  return new URL(cachedSiteUrl)
}
