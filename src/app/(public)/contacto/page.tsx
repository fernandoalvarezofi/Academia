import type { Metadata } from 'next'
import Link from 'next/link'
import { AtSign, Mail, Phone, type LucideIcon } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { PageIntro } from '@/modules/portal/components/page-intro'

export const metadata: Metadata = {
  title: 'Contacto',
  description: 'Canales de contacto del Laboratorio Cliclex y la academia.',
  alternates: { canonical: '/contacto' },
}

const channels: {
  icon: LucideIcon
  label: string
  value: string
  href: string
  external?: boolean
}[] = [
  {
    icon: Mail,
    label: 'Correo electrónico',
    value: 'info@laboratoriocliclex.org',
    href: 'mailto:info@laboratoriocliclex.org',
  },
  { icon: Phone, label: 'Teléfono', value: '221 598-3331', href: 'tel:+542215983331' },
  { icon: Phone, label: 'Teléfono', value: '221 621-6549', href: 'tel:+542216216549' },
  {
    icon: AtSign,
    label: 'Instagram',
    value: '@cliclex.ong',
    href: 'https://www.instagram.com/cliclex.ong/',
    external: true,
  },
]

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="Contacto"
        title="Hablemos"
        description="Escribinos por cualquiera de estos canales para consultas sobre la oferta académica, inscripciones o actividades del Laboratorio Cliclex."
      />
      <Container className="pt-10 pb-20">
        <ul className="grid gap-4 sm:grid-cols-2">
          {channels.map(({ icon: Icon, label, value, href, external }) => (
            <li key={value}>
              <a
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                data-spotlight
                className="flex items-center gap-5 rounded-3xl bg-ink-900 p-6 text-white ring-1 ring-white/10 transition-transform duration-300 ease-out-quint hover:-translate-y-1"
              >
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-accent-300 ring-1 ring-white/15">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <span>
                  <span className="block text-caption text-white/60">{label}</span>
                  <span className="block text-h4">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-body-sm text-fg-secondary">
          Si ya sos alumno, también podés escribirle al equipo docente desde cada curso en el{' '}
          <Link href="/ingresar" className="text-link hover:text-link-hover">
            campus
          </Link>
          .
        </p>
      </Container>
    </>
  )
}
