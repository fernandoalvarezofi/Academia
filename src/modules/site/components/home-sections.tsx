import Link from 'next/link'
import type { Route } from 'next'
import {
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  CirclePlay,
  GraduationCap,
  Lock,
  Presentation,
  Radio,
  ShieldCheck,
  Sparkle,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { CircuitArt } from './circuit-art'
import { CliclexBanner } from './cliclex-banner'

const learningBlocks: { title: string; tag: string; tone: string; icon: LucideIcon }[] = [
  {
    title: 'Aprendé a tu ritmo',
    tag: 'Flexible',
    tone: 'bg-block-blue text-white',
    icon: CirclePlay,
  },
  {
    title: 'Clases en vivo con tus docentes',
    tag: 'Cercano',
    tone: 'bg-block-green text-white',
    icon: Radio,
  },
  {
    title: 'Evaluá lo que aprendiste',
    tag: 'Práctico',
    tone: 'bg-block-yellow text-ink-900',
    icon: BadgeCheck,
  },
]

export function LearningPathSection() {
  return (
    <section aria-labelledby="camino-titulo" className="bg-canvas pt-2 pb-16 md:pt-4 md:pb-24">
      <Container>
        <CliclexBanner />
        <h2 id="camino-titulo" className="max-w-xl text-h2-mobile text-fg md:text-h2">
          Un camino de aprendizaje pensado para vos
        </h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-12 lg:items-stretch">
          <ul className="flex flex-col gap-3 lg:col-span-3">
            {learningBlocks.map((block) => {
              const Icon = block.icon
              return (
                <li
                  key={block.title}
                  className={`flex flex-1 flex-col justify-between gap-4 rounded-2xl p-5 ${block.tone}`}
                >
                  <span className="flex items-start justify-between gap-3">
                    <span className="font-display text-h4">{block.title}</span>
                    <Icon aria-hidden="true" size={24} strokeWidth={2} className="shrink-0" />
                  </span>
                  <span className="self-start rounded-full bg-white/85 px-3 py-1 text-caption font-semibold text-ink-900">
                    {block.tag}
                  </span>
                </li>
              )
            })}
          </ul>
          <div className="lg:col-span-6">
            <div className="h-full rounded-[2rem] bg-ink-900 p-2.5 shadow-raised">
              <CircuitArt
                animated
                tone="brand"
                icon={GraduationCap}
                className="aspect-[16/10] h-full rounded-[1.5rem] lg:aspect-auto"
              />
            </div>
          </div>
          <div className="flex min-h-56 flex-col justify-between gap-8 rounded-3xl bg-sunken p-7 lg:col-span-3">
            <p className="font-display text-h3 text-fg">
              Una experiencia de aprendizaje que avanza con tus metas, lección por lección, hasta el
              certificado
            </p>
            <span aria-hidden="true" className="flex items-center gap-2">
              <ShieldCheck className="size-8 text-brand-700" strokeWidth={2} />
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-block-blue text-white">
                <Lock className="size-4" strokeWidth={2.5} />
              </span>
              <Sparkle className="size-8 text-block-yellow" fill="currentColor" strokeWidth={1} />
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}

const goals: { label: string; href: Route; icon: LucideIcon }[] = [
  {
    label: 'Obtener una diplomatura',
    href: '/programas?tipo=diplomaturas' as Route,
    icon: GraduationCap,
  },
  { label: 'Especializarme', href: '/programas?tipo=especializaciones' as Route, icon: Target },
  { label: 'Actualizarme con un curso', href: '/programas?tipo=cursos' as Route, icon: BookOpen },
  {
    label: 'Asistir a seminarios',
    href: '/programas?tipo=seminarios' as Route,
    icon: Presentation,
  },
  { label: 'Conocer a los docentes', href: '/docentes', icon: Users },
  { label: 'Validar un certificado', href: '/certificados', icon: BadgeCheck },
]

export function GoalsSection({ registrationEnabled }: { registrationEnabled: boolean }) {
  return (
    <section aria-labelledby="metas-titulo" className="bg-subtle py-16 md:py-24">
      <Container className="flex flex-col items-center gap-10 text-center">
        <h2 id="metas-titulo" className="max-w-2xl text-h2-mobile text-fg md:text-h2">
          Transformá tus metas en tu siguiente logro profesional
        </h2>
        <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {goals.map((goal) => {
            const Icon = goal.icon
            return (
              <li key={goal.label}>
                <Link
                  href={goal.href}
                  className="group flex aspect-square flex-col justify-between rounded-2xl bg-brand-900 p-4 text-left text-white shadow-raised transition-colors duration-150 hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-5"
                >
                  <span className="flex items-start justify-between">
                    <span className="inline-flex size-10 items-center justify-center rounded-xl bg-white/10 text-accent-300">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-5 text-brand-100 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                  <span className="font-display text-h4 leading-tight">{goal.label}</span>
                </Link>
              </li>
            )
          })}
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
