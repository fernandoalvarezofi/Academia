import Link from 'next/link'
import { BadgeCheck, CirclePlay, ListChecks, type LucideIcon } from 'lucide-react'
import type { Route } from 'next'
import { toneAt } from '../tones'

const highlights: { icon: LucideIcon; title: string; text: string; href: Route; cta: string }[] = [
  {
    icon: CirclePlay,
    title: 'Clases grabadas y en vivo',
    text: 'Videos protegidos, materiales descargables y encuentros sincrónicos.',
    href: '/programas',
    cta: 'Ver programas',
  },
  {
    icon: ListChecks,
    title: 'Evaluaciones con corrección inmediata',
    text: 'Cuestionarios con intentos, tiempo límite y nota mínima.',
    href: '/inscripciones',
    cta: 'Cómo inscribirme',
  },
  {
    icon: BadgeCheck,
    title: 'Certificados verificables',
    text: 'Cada certificado tiene un código que cualquiera puede validar.',
    href: '/certificados',
    cta: 'Validar un certificado',
  },
]

export function PlatformHighlights() {
  return (
    <ul className="grid gap-3 lg:col-span-6">
      {highlights.map((item, index) => {
        const tone = toneAt(index)
        const Icon = item.icon
        return (
          <li key={item.title}>
            <Link
              href={item.href}
              className={`group flex items-start gap-4 rounded-2xl bg-raised/80 p-5 ring-1 ring-line backdrop-blur transition duration-200 ease-standard hover:-translate-y-0.5 ${tone.ring}`}
            >
              <span className={`inline-flex size-11 shrink-0 items-center justify-center rounded-xl ${tone.bg} ${tone.text}`}>
                <Icon aria-hidden="true" size={22} strokeWidth={1.75} />
              </span>
              <span className="flex flex-col gap-1">
                <span className="text-h4 text-fg">{item.title}</span>
                <span className="text-body-sm text-fg-secondary">{item.text}</span>
                <span className="mt-1 text-label text-link group-hover:text-link-hover">{item.cta} →</span>
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
