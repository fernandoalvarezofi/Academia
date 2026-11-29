import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import {
  BadgeCheck,
  CirclePlay,
  GraduationCap,
  Lock,
  Radio,
  ShieldCheck,
  Sparkle,
  type LucideIcon,
} from 'lucide-react'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { CircuitArt } from './circuit-art'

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
        <div className="relative -mx-2 mb-12 overflow-hidden rounded-2xl shadow-raised md:-mx-5 md:mb-16 md:rounded-3xl lg:-mx-8">
          <Image
            src="/brand/banner-cliclex.png"
            width={2252}
            height={466}
            alt="¡Únete a la lucha contra el ciberdelito y fortalece las nuevas tecnologías! Laboratorio de Lucha contra el Ciberdelito y Fortalecimiento de las Nuevas Tecnologías"
            sizes="(min-width: 1152px) 1120px, 100vw"
            className="h-auto w-full"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 w-1/4 animate-light-sweep"
          >
            <div className="absolute inset-y-[-25%] left-[10%] w-4/5 -skew-x-20 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="absolute inset-y-[-25%] left-[42%] w-[16%] -skew-x-20 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          </div>
        </div>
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
                tone="yellow"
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
