import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  Award,
  BookOpen,
  FileCheck2,
  GraduationCap,
  Mic,
  Radio,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { programTypeLabels, programTypeOrder, type ProgramType } from '@/modules/portal/labels'
import { Container } from '@/shared/ui/container'

const programTypeArt: Record<ProgramType, { photo: string; icon: LucideIcon; text: string }> = {
  diploma: {
    photo: '/images/programas/diplomaturas.webp',
    icon: GraduationCap,
    text: 'Trayectos completos con evaluación y acreditación.',
  },
  specialization: {
    photo: '/images/programas/especializaciones.webp',
    icon: Award,
    text: 'Profundización en áreas específicas de la seguridad.',
  },
  course: {
    photo: '/images/programas/cursos.webp',
    icon: BookOpen,
    text: 'Formación breve para actualizarte en un tema.',
  },
  seminar: {
    photo: '/images/programas/seminarios.webp',
    icon: Mic,
    text: 'Encuentros puntuales con especialistas en actividad.',
  },
}

const guarantees: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Radio, title: 'Clases en vivo', text: 'Con tus docentes, en horario fijo' },
  { icon: Users, title: 'Docentes en actividad', text: 'Profesionales del área' },
  { icon: FileCheck2, title: 'Actas y analítico', text: 'Registro académico formal' },
  { icon: ShieldCheck, title: 'Certificados verificables', text: 'Con código único de validación' },
]

type HomeHeroProps = { registrationEnabled: boolean; signInSlot?: ReactNode }

export function HomeHero({ registrationEnabled, signInSlot }: HomeHeroProps) {
  return (
    <section aria-labelledby="inicio-titulo" className="relative bg-canvas">
      <div className="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-brand-900 pt-14 pb-36 md:pb-44">
        <Image
          src="/images/programas/diplomaturas.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 animate-pan object-cover will-change-transform"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900 via-brand-900/85 to-brand-900/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-brand-900/80 to-transparent"
        />

        <Container>
          <div className="max-w-3xl text-white">
            <p
              className="flex animate-rise items-center gap-3 font-mono text-overline text-accent-300 uppercase"
              style={{ animationDelay: '0ms' }}
            >
              <span aria-hidden="true" className="h-px w-10 bg-accent-300" />
              Formación académica online
            </p>
            <h1
              id="inicio-titulo"
              className="mt-5 animate-rise text-h1-mobile sm:text-display-mobile lg:text-h1"
              style={{ animationDelay: '100ms' }}
            >
              Ciberseguridad para la era de la inteligencia artificial
            </h1>
            <p
              className="mt-6 max-w-xl animate-rise text-body-lg text-brand-100"
              style={{ animationDelay: '200ms' }}
            >
              Diplomaturas, especializaciones, cursos y seminarios dictados por docentes en
              actividad, con clases en vivo, evaluaciones con actas y certificados verificables.
            </p>
            <div
              className="mt-9 flex animate-rise flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ animationDelay: '300ms' }}
            >
              <Link
                href={(registrationEnabled ? '/registro' : '/inscripciones') as Route}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-7 text-label text-brand-900 transition-colors hover:bg-brand-50"
              >
                {registrationEnabled ? 'Empezá tu formación' : 'Cómo inscribirme'}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                href="/programas"
                className="inline-flex min-h-12 items-center justify-center rounded-full px-7 text-label text-white ring-1 ring-white/60 transition-colors ring-inset hover:bg-white/10"
              >
                Ver la oferta académica
              </Link>
              {registrationEnabled && signInSlot ? (
                <div className="sm:w-64">{signInSlot}</div>
              ) : null}
            </div>
            <p
              className="mt-5 animate-rise text-body-sm text-brand-100"
              style={{ animationDelay: '360ms' }}
            >
              ¿Ya sos parte de la academia?{' '}
              <Link href="/ingresar" className="text-label text-accent-300 hover:text-white">
                Ingresá al campus
              </Link>
            </p>
          </div>
          <ul
            aria-label="Lo que garantiza la academia"
            className="mt-12 grid max-w-4xl animate-rise grid-cols-2 gap-y-5 border-t border-white/15 pt-6 text-white sm:grid-cols-4 sm:divide-x sm:divide-white/15"
            style={{ animationDelay: '420ms' }}
          >
            {guarantees.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex flex-col gap-1 pr-4 sm:px-5 sm:first:pl-0">
                <Icon aria-hidden="true" className="size-5 text-accent-300" />
                <span className="mt-1 text-label">{title}</span>
                <span className="text-caption text-brand-100">{text}</span>
              </li>
            ))}
          </ul>
        </Container>
      </div>

      <Container className="relative -mt-28 pb-16 md:-mt-32">
        <h2 className="sr-only">Tipos de programa</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {programTypeOrder.map((type, index) => {
            const art = programTypeArt[type]
            return (
              <li
                key={type}
                className="animate-rise"
                style={{ animationDelay: `${420 + index * 80}ms` }}
              >
                <Link
                  href={`/programas?tipo=${programTypeLabels[type].slug}` as Route}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface shadow-raised ring-1 ring-line transition duration-300 ease-out-quint hover:-translate-y-1.5"
                >
                  <span className="relative block aspect-[16/9] overflow-hidden">
                    <Image
                      src={art.photo}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex flex-1 flex-col gap-2 p-5">
                    <span className="flex items-center gap-2 text-h4 text-fg">
                      <art.icon aria-hidden="true" className="size-5 text-brand-600" />
                      {programTypeLabels[type].plural}
                    </span>
                    <span className="text-body-sm text-fg-secondary">{art.text}</span>
                    <span className="mt-auto pt-2 text-label text-link group-hover:text-link-hover">
                      Ver programas →
                    </span>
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
