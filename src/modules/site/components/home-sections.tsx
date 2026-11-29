import Link from 'next/link'
import type { Route } from 'next'
import { Lock, ShieldCheck, Sparkle } from 'lucide-react'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { CampusHomePreview, PreviewPanel } from './campus-previews'

export function LearningPathSection() {
  return (
    <section aria-labelledby="camino-titulo" className="bg-canvas py-16 md:py-24">
      <Container className="grid gap-5 lg:grid-cols-12 lg:items-center">
        <div className="relative flex min-h-64 flex-col justify-between gap-8 rounded-3xl bg-brand-900 p-7 text-white lg:col-span-3">
          <Sparkle aria-hidden="true" className="absolute top-6 right-6 size-10 text-brand-100" strokeWidth={1.5} fill="currentColor" />
          <h2 id="camino-titulo" className="max-w-[12ch] font-display text-h2-mobile md:text-h2">
            Tu ruta de aprendizaje
          </h2>
          <span className="self-start rounded-full bg-white/15 px-4 py-2 text-label">A tu ritmo</span>
        </div>
        <div className="lg:col-span-6">
          <div className="rounded-[2rem] bg-ink-900 p-2.5 shadow-raised">
            <PreviewPanel viewName="Inicio del campus" label="Vista de demostración del inicio del campus">
              <CampusHomePreview />
            </PreviewPanel>
          </div>
        </div>
        <div className="flex min-h-64 flex-col justify-between gap-8 rounded-3xl bg-sunken p-7 lg:col-span-3">
          <p className="font-display text-h3 text-fg">
            Un campus que acompaña tu avance, lección por lección, hasta el certificado
          </p>
          <span aria-hidden="true" className="flex items-center gap-2">
            <ShieldCheck className="size-8 text-brand-700" strokeWidth={2} />
            <span className="inline-flex size-8 items-center justify-center rounded-lg bg-block-blue text-white">
              <Lock className="size-4" strokeWidth={2.5} />
            </span>
            <Sparkle className="size-8 text-block-yellow" fill="currentColor" strokeWidth={1} />
          </span>
        </div>
      </Container>
    </section>
  )
}

const goals: { label: string; href: Route }[] = [
  { label: 'Obtener una diplomatura', href: '/programas?tipo=diplomaturas' as Route },
  { label: 'Especializarme', href: '/programas?tipo=especializaciones' as Route },
  { label: 'Actualizarme con un curso', href: '/programas?tipo=cursos' as Route },
  { label: 'Asistir a seminarios', href: '/programas?tipo=seminarios' as Route },
  { label: 'Conocer a los docentes', href: '/docentes' },
  { label: 'Validar un certificado', href: '/certificados' },
]

export function GoalsSection({ registrationEnabled }: { registrationEnabled: boolean }) {
  return (
    <section aria-labelledby="metas-titulo" className="bg-subtle py-16 md:py-24">
      <Container className="flex flex-col items-center gap-10 text-center">
        <h2 id="metas-titulo" className="max-w-2xl text-h2-mobile text-fg md:text-h2">
          Transformá tus metas en tu siguiente logro profesional
        </h2>
        <ul className="flex max-w-3xl flex-wrap justify-center gap-3">
          {goals.map((goal) => (
            <li key={goal.label}>
              <Link
                href={goal.href}
                className="inline-flex min-h-12 items-center rounded-full bg-surface px-5 text-label text-fg ring-1 ring-line transition-colors duration-150 hover:ring-brand-500"
              >
                {goal.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-col items-center gap-6 pt-6">
          <p className="max-w-xl font-display text-h2-mobile text-fg md:text-h2">
            Empezá a hacerlas realidad desde hoy
          </p>
          <ButtonLink href={registrationEnabled ? '/registro' : '/inscripciones'} variant="primary">
            Comenzar
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
