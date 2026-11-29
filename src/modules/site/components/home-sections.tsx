import Link from 'next/link'
import type { Route } from 'next'
import { BadgeCheck, CirclePlay, Radio, type LucideIcon } from 'lucide-react'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'

const learningBlocks: { title: string; tag: string; tone: string; icon: LucideIcon }[] = [
  { title: 'Aprendé a tu ritmo', tag: 'Flexible', tone: 'bg-block-blue text-white', icon: CirclePlay },
  { title: 'Clases en vivo con tus docentes', tag: 'Cercano', tone: 'bg-block-green text-white', icon: Radio },
  { title: 'Evaluá lo que aprendiste', tag: 'Práctico', tone: 'bg-block-yellow text-ink-900', icon: BadgeCheck },
]

export function LearningPathSection() {
  return (
    <section aria-labelledby="camino-titulo" className="bg-canvas py-16 md:py-24">
      <Container>
        <h2 id="camino-titulo" className="max-w-xl text-h2-mobile text-fg md:text-h2">
          Un camino de aprendizaje pensado para vos
        </h2>
        <ul className="mt-8 grid gap-4 md:grid-cols-3">
          {learningBlocks.map((block) => {
            const Icon = block.icon
            return (
              <li key={block.title} className={`flex min-h-48 flex-col justify-between gap-6 rounded-3xl p-7 ${block.tone}`}>
                <span className="flex items-start justify-between gap-4">
                  <span className="font-display text-h3">{block.title}</span>
                  <Icon aria-hidden="true" size={30} strokeWidth={2} className="shrink-0" />
                </span>
                <span className="self-start rounded-full bg-white/85 px-4 py-1.5 text-label text-ink-900">{block.tag}</span>
              </li>
            )
          })}
        </ul>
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
