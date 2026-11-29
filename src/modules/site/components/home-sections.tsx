import Link from 'next/link'
import type { Route } from 'next'
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  CirclePlay,
  GraduationCap,
  MessageSquare,
  Mic,
  Radio,
  type LucideIcon,
} from 'lucide-react'
import { programTypeLabels, type ProgramType } from '@/modules/portal/labels'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { CampusHomePreview, PreviewPanel } from './campus-previews'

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
    tone: 'bg-block-green text-ink-900',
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
    <section aria-labelledby="camino-titulo" className="bg-canvas py-16 md:py-24">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="flex flex-col gap-4 lg:col-span-4">
          <h2 id="camino-titulo" className="text-h2-mobile text-fg md:text-h2">
            Un camino de aprendizaje pensado para vos
          </h2>
          <ul className="mt-2 flex flex-col gap-3">
            {learningBlocks.map((block) => {
              const Icon = block.icon
              return (
                <li
                  key={block.title}
                  className={`flex items-start justify-between gap-4 rounded-2xl p-5 ${block.tone}`}
                >
                  <span className="flex flex-col gap-3">
                    <span className="font-display text-h3">{block.title}</span>
                    <span className="self-start rounded-full bg-white/80 px-3 py-1 text-caption font-semibold text-ink-900">
                      {block.tag}
                    </span>
                  </span>
                  <Icon aria-hidden="true" size={28} strokeWidth={2} className="shrink-0" />
                </li>
              )
            })}
          </ul>
        </div>
        <div className="lg:col-span-8">
          <PreviewPanel viewName="Inicio del campus" label="Vista de demostración">
            <CampusHomePreview />
          </PreviewPanel>
        </div>
      </Container>
    </section>
  )
}

const schoolCards: { type: ProgramType; icon: LucideIcon; tone: string; text: string }[] = [
  { type: 'diploma', icon: GraduationCap, tone: 'bg-block-blue', text: 'text-white' },
  { type: 'specialization', icon: Award, tone: 'bg-block-green', text: 'text-ink-900' },
  { type: 'course', icon: BookOpen, tone: 'bg-block-pink', text: 'text-ink-900' },
  { type: 'seminar', icon: Mic, tone: 'bg-block-yellow', text: 'text-ink-900' },
]

export function SchoolsSection() {
  return (
    <section aria-labelledby="escuelas-titulo" className="bg-subtle py-16 md:py-24">
      <Container>
        <h2 id="escuelas-titulo" className="text-h2-mobile text-fg md:text-h2">
          Elegí qué aprender hoy
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {schoolCards.map((card) => {
            const Icon = card.icon
            const label = programTypeLabels[card.type].plural
            return (
              <li key={card.type}>
                <Link
                  href={`/programas?tipo=${programTypeLabels[card.type].slug}` as Route}
                  className="group flex flex-col gap-3"
                >
                  <span
                    className={`relative flex aspect-[4/5] flex-col items-center justify-between overflow-hidden rounded-2xl p-5 transition-transform duration-200 ease-standard group-hover:-translate-y-1 ${card.tone} ${card.text}`}
                  >
                    <span className="rounded-full bg-black/15 px-3 py-1 text-label">{label}</span>
                    <span
                      aria-hidden="true"
                      className="flex size-24 items-center justify-center rounded-full bg-white/90 text-ink-900 sm:size-28"
                    >
                      <Icon size={48} strokeWidth={1.75} />
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-10 -left-10 size-32 rounded-full bg-white/15"
                    />
                  </span>
                  <span className="flex items-center gap-1.5 text-label text-fg">
                    {label}
                    <ArrowRight
                      aria-hidden="true"
                      size={16}
                      className="transition-transform duration-200 group-hover:translate-x-0.5"
                    />
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

const communityCards: { title: string; text: string; icon: LucideIcon; tone: string }[] = [
  {
    title: 'Clases en vivo',
    text: 'Encuentros sincrónicos con tus docentes; la grabación queda disponible en el campus.',
    icon: Radio,
    tone: 'bg-block-violet text-white',
  },
  {
    title: 'Consultas con docentes',
    text: 'Escribí al equipo docente desde cada curso y recibí el aviso cuando te respondan.',
    icon: MessageSquare,
    tone: 'bg-block-orange text-white',
  },
  {
    title: 'Certificados verificables',
    text: 'Al aprobar recibís un certificado con código único que cualquiera puede validar.',
    icon: BadgeCheck,
    tone: 'bg-block-green text-ink-900',
  },
]

export function CommunitySection() {
  return (
    <section aria-labelledby="comunidad-titulo" className="bg-canvas py-16 md:py-24">
      <Container>
        <h2
          id="comunidad-titulo"
          className="mx-auto max-w-2xl text-center text-h2-mobile text-fg md:text-h2"
        >
          Por eso te guardamos un lugar
        </h2>
        <ul className="mt-10 grid gap-4 md:grid-cols-3">
          {communityCards.map((card) => {
            const Icon = card.icon
            return (
              <li
                key={card.title}
                className="flex flex-col gap-5 rounded-3xl bg-subtle p-6 ring-1 ring-line"
              >
                <span
                  className={`inline-flex size-14 items-center justify-center rounded-2xl ${card.tone}`}
                >
                  <Icon aria-hidden="true" size={26} strokeWidth={2} />
                </span>
                <span className="font-display text-h3 text-fg">{card.title}</span>
                <span className="text-body text-fg-secondary">{card.text}</span>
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
