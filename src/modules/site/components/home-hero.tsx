import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import { ArrowRight, BadgeCheck, FileCheck2, Fingerprint, Radio, Users } from 'lucide-react'
import { Container } from '@/shared/ui/container'

const highlights = [
  { icon: Radio, title: 'Clases en vivo', text: 'Con tus docentes, además de las grabadas' },
  { icon: Users, title: 'Docentes en actividad', text: 'Profesionales de la seguridad' },
  { icon: FileCheck2, title: 'Actas y analítico', text: 'Registro académico formal' },
  { icon: Fingerprint, title: 'Certificados verificables', text: 'Código único de validación' },
]

type HomeHeroProps = { registrationEnabled: boolean; signInSlot?: ReactNode }

export function HomeHero({ registrationEnabled, signInSlot }: HomeHeroProps) {
  return (
    <section aria-labelledby="inicio-titulo" className="bg-canvas">
      <div className="relative isolate overflow-hidden bg-ink-900 text-white">
        <div
          aria-hidden="true"
          className="absolute top-10 left-1/4 -z-10 size-96 rounded-full bg-brand-600/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-1/4 bottom-0 -z-10 size-80 rounded-full bg-accent-300/20 blur-3xl"
        />
        <Container className="grid items-center gap-14 pt-14 pb-20 lg:grid-cols-2 lg:gap-16 lg:pt-20 lg:pb-24">
          <div>
            <p
              className="animate-rise font-mono text-overline tracking-widest text-accent-300 uppercase"
              style={{ animationDelay: '0ms' }}
            >
              Academia de Ciberseguridad · Formación online
            </p>
            <h1
              id="inicio-titulo"
              className="mt-6 animate-rise font-display text-h1-mobile font-bold tracking-tight sm:text-display-mobile"
              style={{ animationDelay: '100ms' }}
            >
              Ciberseguridad para la era de la{' '}
              <span className="bg-gradient-to-r from-accent-300 to-brand-100 bg-clip-text text-transparent">
                inteligencia artificial
              </span>
            </h1>
            <p
              className="mt-6 max-w-lg animate-rise text-body-lg text-brand-100"
              style={{ animationDelay: '200ms' }}
            >
              Diplomaturas, especializaciones, cursos y seminarios con docentes en actividad, clases
              en vivo, evaluación formal y certificados verificables.
            </p>
            <div
              className="mt-10 flex animate-rise flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ animationDelay: '300ms' }}
            >
              <Link
                href={(registrationEnabled ? '/registro' : '/inscripciones') as Route}
                className="group inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-white px-7 text-label text-brand-900 transition-colors hover:bg-brand-50"
              >
                {registrationEnabled ? 'Empezá tu formación' : 'Cómo inscribirme'}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                href="/programas"
                className="inline-flex min-h-13 items-center justify-center rounded-full px-7 text-label text-white ring-1 ring-white/30 transition-colors ring-inset hover:bg-white/10"
              >
                Ver la oferta académica
              </Link>
              {registrationEnabled && signInSlot ? (
                <div className="sm:w-64">{signInSlot}</div>
              ) : null}
            </div>
            <p
              className="mt-6 animate-rise text-body-sm text-brand-100"
              style={{ animationDelay: '360ms' }}
            >
              ¿Ya sos parte de la academia?{' '}
              <Link href="/ingresar" className="text-label text-accent-300 hover:text-white">
                Ingresá al campus
              </Link>
            </p>
          </div>

          <div
            aria-hidden="true"
            className="relative mx-auto w-full max-w-xl animate-rise lg:max-w-none"
            style={{ animationDelay: '200ms' }}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] ring-1 ring-white/10">
              <Image
                src="/images/home/equipo-seguridad.jpg"
                alt=""
                fill
                priority
                data-parallax
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 via-transparent to-transparent" />
            </div>
            <div className="absolute -bottom-10 -left-4 hidden aspect-[4/3] w-[42%] overflow-hidden rounded-3xl shadow-raised ring-4 ring-ink-900 sm:block lg:-left-10">
              <Image
                src="/images/home/aula-magna.jpg"
                alt=""
                fill
                sizes="20vw"
                className="object-cover"
              />
            </div>
            <div className="absolute top-6 -right-2 flex items-center gap-2.5 rounded-2xl bg-white/95 px-4 py-3 text-ink-900 shadow-raised backdrop-blur sm:-right-6">
              <span className="relative flex size-2.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-status-danger-fg opacity-60" />
                <span className="relative inline-flex size-2.5 rounded-full bg-status-danger-fg" />
              </span>
              <span className="text-label">Clases en vivo</span>
            </div>
            <div className="absolute right-4 -bottom-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-ink-900 shadow-raised sm:right-8">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <BadgeCheck className="size-5" />
              </span>
              <span>
                <span className="block text-label">Certificado verificable</span>
                <span className="block text-caption text-ink-500">Con código único</span>
              </span>
            </div>
          </div>
        </Container>
      </div>

      <div className="border-b border-line bg-surface">
        <Container>
          <h2 className="sr-only">Lo que distingue a la academia</h2>
          <ul className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {highlights.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex items-start gap-3 py-6 lg:px-6 lg:first:pl-0">
                <Icon aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-label text-fg">{title}</span>
                  <span className="block text-caption text-fg-muted">{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  )
}
