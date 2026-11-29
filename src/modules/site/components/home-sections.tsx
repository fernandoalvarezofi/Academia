import Image from 'next/image'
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
import type { ReactNode } from 'react'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { CircuitArt } from './circuit-art'
import { CliclexBanner } from './cliclex-banner'

const accentTraces = ['M0 70h40l14-14h30l12 12h44', 'M96 0v24l-12 12v24', 'M140 0v40l12 12v40']

function CircuitAccent({ index, className }: { index: number; className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 110"
      className={`absolute -top-2 -right-6 -z-10 w-40 transition-opacity duration-200 ${className}`}
    >
      <g fill="none" stroke="currentColor" strokeWidth="1.2">
        {accentTraces.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <circle
        cx="84"
        cy="56"
        r="3"
        fill="currentColor"
        className="[transform-origin:center] animate-node-pulse [transform-box:fill-box]"
        style={{ animationDelay: `${index * 0.4}s` }}
      />
    </svg>
  )
}

const learningBlocks: { title: string; tag: string; tone: string; icon: LucideIcon }[] = [
  {
    title: 'Aprendé a tu ritmo',
    tag: 'Flexible',
    tone: 'bg-navy-800 text-white',
    icon: CirclePlay,
  },
  {
    title: 'Clases en vivo con tus docentes',
    tag: 'Cercano',
    tone: 'bg-brand-600 text-white',
    icon: Radio,
  },
  {
    title: 'Evaluá lo que aprendiste',
    tag: 'Práctico',
    tone: 'bg-gold-400 text-ink-900',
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
            {learningBlocks.map((block, index) => {
              const Icon = block.icon
              return (
                <li
                  key={block.title}
                  className={`group relative isolate flex flex-1 flex-col justify-between gap-5 overflow-hidden rounded-2xl p-5 shadow-raised ring-1 ring-black/5 transition duration-200 ease-out-quint hover:-translate-y-1 ${block.tone}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-br from-white/20 via-transparent to-black/10"
                  />
                  <CircuitAccent index={index} className="opacity-30 group-hover:opacity-60" />
                  <Icon
                    aria-hidden="true"
                    strokeWidth={1}
                    className="absolute -right-4 -bottom-6 -z-10 size-28 opacity-10 transition-transform duration-300 group-hover:scale-110"
                  />
                  <span className="flex items-start justify-between gap-3">
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/20 ring-1 ring-white/40 backdrop-blur-sm">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                    </span>
                    <span className="font-mono text-caption opacity-70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="flex flex-col items-start gap-3">
                    <span className="font-display text-h4 leading-tight">{block.title}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-caption font-semibold text-ink-900">
                      <span aria-hidden="true" className="size-1.5 rounded-full bg-brand-600" />
                      {block.tag}
                    </span>
                  </span>
                </li>
              )
            })}
          </ul>
          <div className="lg:col-span-6">
            <div className="h-full rounded-[2rem] bg-ink-900 p-2.5 shadow-raised">
              <CircuitArt
                animated
                tone="petrol"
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
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-navy-800 text-white">
                <Lock className="size-4" strokeWidth={2.5} />
              </span>
              <Sparkle className="size-8 text-gold-400" fill="currentColor" strokeWidth={1} />
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}

const goals: { label: string; detail: string; href: Route; icon: LucideIcon; photo: string }[] = [
  {
    label: 'Obtener una diplomatura',
    detail: 'Formación integral',
    href: '/programas?tipo=diplomaturas' as Route,
    icon: GraduationCap,
    photo: '/images/metas/diplomatura.webp',
  },
  {
    label: 'Especializarme',
    detail: 'Profundizá en un área',
    href: '/programas?tipo=especializaciones' as Route,
    icon: Target,
    photo: '/images/metas/especializacion.webp',
  },
  {
    label: 'Actualizarme con un curso',
    detail: 'Formación breve',
    href: '/programas?tipo=cursos' as Route,
    icon: BookOpen,
    photo: '/images/metas/curso.webp',
  },
  {
    label: 'Asistir a seminarios',
    detail: 'Temas puntuales',
    href: '/programas?tipo=seminarios' as Route,
    icon: Presentation,
    photo: '/images/metas/seminarios.webp',
  },
  {
    label: 'Conocer a los docentes',
    detail: 'Quiénes enseñan',
    href: '/docentes',
    icon: Users,
    photo: '/images/metas/docentes.webp',
  },
  {
    label: 'Validar un certificado',
    detail: 'Con su código único',
    href: '/certificados',
    icon: BadgeCheck,
    photo: '/images/metas/certificado.webp',
  },
]

type GoalsSectionProps = { registrationEnabled: boolean; newsletterSlot?: ReactNode }

export function GoalsSection({ registrationEnabled, newsletterSlot }: GoalsSectionProps) {
  return (
    <section aria-labelledby="metas-titulo" className="bg-subtle py-16 md:py-24">
      <Container className="flex flex-col items-center gap-10 text-center">
        <h2 id="metas-titulo" className="max-w-2xl text-h2-mobile text-fg md:text-h2">
          Transformá tus metas en tu siguiente logro profesional
        </h2>
        <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {goals.map((goal, index) => {
            const Icon = goal.icon
            return (
              <li key={goal.label}>
                <Link
                  href={goal.href}
                  className="group relative isolate flex aspect-square flex-col justify-between overflow-hidden rounded-2xl bg-brand-900 p-4 text-left text-white shadow-raised ring-1 ring-white/10 transition duration-200 ease-out-quint hover:-translate-y-1 hover:shadow-glow focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus sm:p-5"
                >
                  <Image
                    src={goal.photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 180px, (min-width: 640px) 33vw, 50vw"
                    className="-z-20 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-900 via-brand-900/75 to-brand-900/35"
                  />
                  <span className="flex items-start justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-accent-400/15 text-accent-300 ring-1 ring-accent-300/30">
                      <Icon aria-hidden="true" className="size-5" strokeWidth={2} />
                    </span>
                    <span className="font-mono text-caption text-brand-100/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="font-display text-h4 leading-tight">{goal.label}</span>
                    <span className="flex items-center justify-between gap-2 text-caption text-brand-100">
                      {goal.detail}
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 shrink-0 text-accent-300 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </span>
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
        {newsletterSlot ? <div className="mt-6 w-full">{newsletterSlot}</div> : null}
      </Container>
    </section>
  )
}
