import type { MetadataRoute } from 'next'
import { getServerEnv } from '@/shared/config/server-env'
import { getSiteUrl } from '@/shared/config/site-url'

const privatePaths = [
  '/admin',
  '/campus',
  '/auth',
  '/certificados/',
  '/ingresar',
  '/registro',
  '/recuperar',
  '/restablecer',
  '/configurar-2fa',
  '/verificar-2fa',
  '/aceptar-privacidad',
  '/cuenta-inactiva',
]

export default function robots(): MetadataRoute.Robots {
  if (!getServerEnv().SITE_INDEXING_ENABLED) {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: privatePaths },
    sitemap: new URL('/sitemap.xml', getSiteUrl()).toString(),
  }
}
