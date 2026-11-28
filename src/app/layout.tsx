import type { Metadata } from 'next'
import { Roboto, Roboto_Mono, Work_Sans } from 'next/font/google'
import type { ReactNode } from 'react'
import { institution } from '@/modules/site/content'
import { getSiteUrl } from '@/shared/config/site-url'
import './globals.css'

const workSans = Work_Sans({
  subsets: ['latin'],
  weight: ['500', '600'],
  display: 'swap',
  variable: '--font-work-sans',
})

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-roboto',
})

const robotoMono = Roboto_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  display: 'swap',
  variable: '--font-roboto-mono',
})

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: { default: institution.siteName, template: `%s · ${institution.siteName}` },
  description: institution.description,
  applicationName: institution.siteName,
  openGraph: {
    siteName: institution.siteName,
    locale: 'es_AR',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" className={`${workSans.variable} ${roboto.variable} ${robotoMono.variable}`}>
      <body>{children}</body>
    </html>
  )
}
