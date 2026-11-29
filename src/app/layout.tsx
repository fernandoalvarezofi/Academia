import type { Metadata } from 'next'
import { Bricolage_Grotesque, Geist_Mono, Plus_Jakarta_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { institution } from '@/modules/site/content'
import { getServerEnv } from '@/shared/config/server-env'
import { getSiteUrl } from '@/shared/config/site-url'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-jakarta',
})

const bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-bricolage',
})

const geistMono = Geist_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist-mono',
})

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: institution.name, template: `%s · ${institution.name}` },
  description: institution.description,
  applicationName: institution.name,
  robots: getServerEnv().SITE_INDEXING_ENABLED ? undefined : { index: false, follow: false },
  openGraph: {
    siteName: institution.name,
    title: institution.name,
    description: institution.description,
    locale: 'es_AR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${jakarta.variable} ${bricolage.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
