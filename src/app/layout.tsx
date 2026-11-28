import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import type { ReactNode } from 'react'
import { institution } from '@/modules/site/content'
import { getSiteUrl } from '@/shared/config/site-url'
import './globals.css'

const geist = Geist({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-geist',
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
    <html lang="es" className={`${geist.variable} ${geistMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
