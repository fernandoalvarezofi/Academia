import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import {
  ArrowRight,
  BrainCircuit,
  FileCheck2,
  Fingerprint,
  Radio,
  ShieldCheck,
  Sparkles,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '@/shared/ui/container'

type MosaicTile =
  | { kind: 'photo'; src: string; shape: string; tone: string }
  | { kind: 'icon'; icon: LucideIcon; label: string; shape: string; tone: string }

const mosaic: MosaicTile[] = [
  {
    kind: 'photo',
    src: '/images/programas/especializaciones.webp',
    shape: 'rounded-full',
    tone: 'bg-accent-300',
  },
  {
    kind: 'icon',
    icon: ShieldCheck,
    label: 'Ciberseguridad',
    shape: 'rounded-3xl',
    tone: 'bg-white text-brand-900',
  },
  {
    kind: 'photo',
    src: '/images/metas/docentes.webp',
    shape: 'rounded-t-full rounded-b-3xl',
    tone: 'bg-gold-400',
  },
  {
    kind: 'photo',
    src: '/images/programas/cursos.webp',
    shape: 'rounded-3xl rounded-tr-[5rem]',
    tone: 'bg-brand-100',
  },
  {
    kind: 'photo',
    src: '/images/programas/seminarios.webp',
    shape: 'rounded-full',
    tone: 'bg-brand-600',
  },
  {
    kind: 'icon',
    icon: BrainCircuit,
    label: 'Inteligencia artificial',
    shape: 'rounded-b-full rounded-t-3xl',
    tone: 'bg-accent-300 text-brand-900',
  },
]

const highlights: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Radio,
    title: 'Clases en vivo',
    text: 'Encuentros sincrónicos con tus docentes, además de las clases grabadas.',
  },
  {
    icon: Users,
    title: 'Docentes en actividad',
    text: 'Profesionales que trabajan hoy en seguridad de la información.',
  },
  {
    icon: FileCheck2,
    title: 'Actas y analítico',
    text: 'Calificaciones con registro formal, como en la universidad.',
  },
  {
    icon: Fingerprint,
    title: 'Certificados verificables',
    text: 'Cada certificado tiene un código único que cualquiera puede validar.',
  },
]

function Swoosh() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 200 20"
      preserveAspectRatio="none"
      className="absolute -bottom-2 left-0 h-3 w-full text-accent-300 md:-bottom-3 md:h-4"
    >
      <path
        d="M2 14C40 6 120 2 198 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </svg>
  )
}

type HomeHeroProps = { registrationEnabled: boolean; signInSlot?: ReactNode }

export function HomeHero({ registrationEnabled, signInSlot }: HomeHeroProps) {
  return (
    <section aria-labelledby="inicio-titulo" className="relative bg-canvas">
      <div className="relative isolate overflow-hidden bg-brand-900 pt-14 pb-36 text-white md:pt-20 md:pb-44">
        <div
          aria-hidden="true"
          className="absolute -top-40 -left-32 -z-10 size-[36rem] rounded-full bg-brand-600/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute -right-24 bottom-0 -z-10 size-[28rem] rounded-full bg-accent-300/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px] opacity-[0.07]"
        />

        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p
              className="inline-flex animate-rise items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-label text-brand-50 ring-1 ring-white/15"
              style={{ animationDelay: '0ms' }}
            >
              <Sparkles aria-hidden="true" className="size-4 text-accent-300" />
              Formación académica online
            </p>
            <h1
              id="inicio-titulo"
              className="mt-7 animate-rise font-display text-display-mobile font-extrabold tracking-tight uppercase md:text-display"
              style={{ animationDelay: '100ms' }}
            >
              Ciberseguridad para la era de la{' '}
              <span className="relative inline-block text-accent-300">
                IA
                <Swoosh />
              </span>
            </h1>
            <p
              className="mt-8 max-w-xl animate-rise text-body-lg text-brand-100"
              style={{ animationDelay: '200ms' }}
            >
              Diplomaturas, especializaciones, cursos y seminarios dictados por docentes en
              actividad, con clases en vivo, evaluaciones con actas y certificados verificables.
            </p>
            <div
              className="mt-10 flex animate-rise flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ animationDelay: '300ms' }}
            >
              <Link
                href={(registrationEnabled ? '/registro' : '/inscripciones') as Route}
                className="group inline-flex min-h-13 items-center justify-center gap-3 rounded-full bg-accent-300 py-2 pr-2 pl-7 text-label text-brand-900 transition-colors hover:bg-white"
              >
                {registrationEnabled ? 'Empezá tu formación' : 'Cómo inscribirme'}
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-900 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight aria-hidden="true" className="size-4" />
                </span>
              </Link>
              <Link
                href="/programas"
                className="inline-flex min-h-13 items-center justify-center rounded-full px-7 text-label text-white ring-1 ring-white/40 transition-colors ring-inset hover:bg-white/10"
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

          <div className="lg:col-span-5" aria-hidden="true">
            <div className="mx-auto grid max-w-md grid-cols-3 gap-3 sm:gap-4">
              {mosaic.map((tile, index) => (
                <div
                  key={index}
                  className={`relative aspect-square animate-rise overflow-hidden ${tile.shape} ${tile.tone}`}
                  style={{ animationDelay: `${200 + index * 90}ms` }}
                >
                  {tile.kind === 'photo' ? (
                    <Image
                      src={tile.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 160px, 33vw"
                      className="object-cover transition-transform duration-700 hover:scale-110"
                    />
                  ) : (
                    <span className="flex size-full flex-col items-center justify-center gap-2 p-3 text-center">
                      <tile.icon className="size-8" strokeWidth={1.75} />
                      <span className="text-caption font-semibold">{tile.label}</span>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Container>
      </div>

      <Container className="relative -mt-24 pb-6 md:-mt-28">
        <h2 className="sr-only">Lo que distingue a la academia</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }, index) => (
            <li
              key={title}
              className="animate-rise rounded-2xl bg-surface p-6 shadow-raised ring-1 ring-line transition duration-300 ease-out-quint hover:-translate-y-1"
              style={{ animationDelay: `${480 + index * 80}ms` }}
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <Icon aria-hidden="true" className="size-5" />
              </span>
              <p className="mt-4 text-h4 text-fg">{title}</p>
              <p className="mt-1.5 text-body-sm text-fg-secondary">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
