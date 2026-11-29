import Link from 'next/link'
import type { Route } from 'next'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  GraduationCap,
  Mic,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '@/shared/ui/container'

type ArtTone = 'brand' | 'blue' | 'yellow' | 'pink' | 'green' | 'violet'

const artTones: Record<ArtTone, { bg: string; ink: string }> = {
  brand: { bg: 'from-brand-800 to-brand-900', ink: 'text-brand-100' },
  blue: { bg: 'from-block-blue to-[#3557d6]', ink: 'text-white' },
  yellow: { bg: 'from-block-yellow to-[#f2b705]', ink: 'text-ink-900' },
  pink: { bg: 'from-block-pink to-[#e45fbd]', ink: 'text-ink-900' },
  green: { bg: 'from-brand-500 to-brand-700', ink: 'text-white' },
  violet: { bg: 'from-block-violet to-[#6a3ae0]', ink: 'text-white' },
}

function CircuitArt({ tone, icon: Icon, className = '' }: { tone: ArtTone; icon: LucideIcon; className?: string }) {
  const colors = artTones[tone]
  return (
    <div aria-hidden="true" className={`relative overflow-hidden bg-gradient-to-br ${colors.bg} ${colors.ink} ${className}`}>
      <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full opacity-25">
        <g fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M0 40h60l20 20h40l20-20h60M0 100h30l20-20h60l20 20h70M0 160h80l20-20h40l20 20h40" />
          <path d="M40 0v30l20 20v40M120 0v40l-20 20v50l20 20v70M170 0v60l-20 20v120" />
        </g>
        <g fill="currentColor">
          <circle cx="60" cy="40" r="3" />
          <circle cx="140" cy="40" r="3" />
          <circle cx="110" cy="80" r="3" />
          <circle cx="100" cy="160" r="3" />
          <circle cx="150" cy="80" r="3" />
          <circle cx="60" cy="90" r="3" />
        </g>
      </svg>
      <div className="absolute -right-10 -bottom-10 size-40 rounded-full bg-white/10" />
      <Icon className="absolute top-1/2 left-1/2 size-16 -translate-x-1/2 -translate-y-1/2 drop-shadow-sm md:size-20" strokeWidth={1.5} />
    </div>
  )
}

type MosaicItem = { label: string; href: Route; icon: LucideIcon; tone: ArtTone; dark: boolean }

const featuredPrograms: MosaicItem[] = [
  { label: 'Diplomaturas', href: '/programas?tipo=diplomaturas' as Route, icon: GraduationCap, tone: 'blue', dark: false },
  { label: 'Especializaciones', href: '/programas?tipo=especializaciones' as Route, icon: Award, tone: 'yellow', dark: true },
]

const compactPrograms: MosaicItem[] = [
  { label: 'Cursos', href: '/programas?tipo=cursos' as Route, icon: BookOpen, tone: 'pink', dark: true },
  { label: 'Seminarios', href: '/programas?tipo=seminarios' as Route, icon: Mic, tone: 'violet', dark: false },
  { label: 'Cuerpo docente', href: '/docentes', icon: Users, tone: 'green', dark: false },
  { label: 'Certificados', href: '/certificados', icon: BadgeCheck, tone: 'brand', dark: true },
]

function MosaicLabel({ label, dark }: { label: string; dark: boolean }) {
  return (
    <span className="flex flex-col items-center gap-3 text-center">
      <span className="font-display text-label font-extrabold tracking-wide uppercase">{label}</span>
      <span className={`h-0.5 w-8 ${dark ? 'bg-white' : 'bg-brand-900'}`} />
    </span>
  )
}

export function ProgramsMosaic() {
  return (
    <section aria-labelledby="programas-mosaico-titulo" className="bg-subtle py-16 md:py-24">
      <Container>
        <h2 id="programas-mosaico-titulo" className="font-display text-h2-mobile font-extrabold tracking-tight text-fg uppercase md:text-h1">
          Descubrí nuestros programas
        </h2>
        <p className="mt-4 max-w-3xl text-body-lg text-fg-secondary">
          Formación pensada para quienes protegen información, sistemas y personas: desde una primera aproximación a la
          seguridad digital hasta trayectos de especialización, con docentes en actividad y prácticas guiadas.
        </p>
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredPrograms.map((item) => (
            <li key={item.label} className="lg:row-span-2">
              <Link
                href={item.href}
                className={`group flex h-full flex-col overflow-hidden transition-shadow duration-200 hover:shadow-raised ${item.dark ? 'bg-brand-900 text-white' : 'bg-surface text-fg'}`}
              >
                <CircuitArt tone={item.tone} icon={item.icon} className="aspect-[16/10] lg:aspect-auto lg:flex-1" />
                <span className="flex min-h-36 items-start justify-center px-6 pt-8 pb-10">
                  <MosaicLabel label={item.label} dark={item.dark} />
                </span>
              </Link>
            </li>
          ))}
          {compactPrograms.map((item) => (
            <li key={item.label}>
              <Link
                href={item.href}
                className={`group grid h-full min-h-40 grid-cols-2 overflow-hidden transition-shadow duration-200 hover:shadow-raised ${item.dark ? 'bg-brand-900 text-white' : 'bg-surface text-fg'}`}
              >
                <span className="flex items-start justify-center px-4 pt-6">
                  <MosaicLabel label={item.label} dark={item.dark} />
                </span>
                <CircuitArt tone={item.tone} icon={item.icon} className="h-full" />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}

export function MissionBand() {
  return (
    <section aria-labelledby="mision-titulo" className="bg-canvas">
      <div className="grid lg:grid-cols-3">
        <div className="bg-brand-900 px-6 py-14 text-white sm:px-10 md:py-20 lg:col-span-2 lg:px-16">
          <div className="max-w-3xl">
            <h2 id="mision-titulo" className="font-display text-h2-mobile font-extrabold tracking-tight uppercase md:text-h2">
              Ciberseguridad con compromiso
            </h2>
            <p className="mt-5 text-body-lg text-white/85">
              Creemos que la seguridad digital es una responsabilidad compartida. Por eso formamos profesionales capaces de
              prevenir, detectar y responder a incidentes, con una mirada ética y al servicio de las personas y las
              instituciones que confían en la tecnología.
            </p>
            <Link
              href="/autoridades"
              className="mt-8 inline-flex min-h-12 items-center gap-3 bg-white px-6 text-label font-bold tracking-wide text-brand-900 uppercase transition-colors duration-150 hover:bg-brand-50"
            >
              Conocé la institución
              <ArrowUpRight aria-hidden="true" size={18} />
            </Link>
          </div>
        </div>
        <CircuitArt tone="green" icon={ShieldCheck} className="min-h-64 lg:min-h-0" />
      </div>
    </section>
  )
}

export function CertificateHighlight() {
  const year = new Date().getFullYear()

  return (
    <section aria-labelledby="destacado-titulo" className="bg-ink-900 py-16 text-white md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-label font-bold tracking-wider text-white/80 uppercase">Destacado</p>
          <h2 id="destacado-titulo" className="mt-5 text-h2-mobile md:text-h1">
            Cada certificado, verificable en segundos
          </h2>
          <p className="mt-5 text-body-lg text-white/80">
            Al aprobar un curso se emite automáticamente un certificado con código único. Empleadores e instituciones pueden
            comprobar su autenticidad desde la página de validación, sin trámites ni intermediarios.
          </p>
          <Link href="/certificados" className="group mt-8 inline-flex items-center gap-4 text-label font-semibold">
            <span className="inline-flex size-12 items-center justify-center rounded-full bg-white text-ink-900 transition-transform duration-200 group-hover:translate-x-1">
              <ArrowRight aria-hidden="true" size={20} />
            </span>
            Validar un certificado
          </Link>
        </div>
        <div className="relative pt-8 lg:col-span-7">
          <p className="absolute top-0 right-0 flex items-center gap-2 text-label font-semibold text-white/80">
            {year}
            <span aria-hidden="true" className="inline-flex size-4 items-center justify-center rounded-full ring-2 ring-white">
              <span className="size-1.5 rounded-full bg-white" />
            </span>
          </p>
          <div role="img" aria-label="Ejemplo ilustrativo de un certificado de aprobación" className="relative overflow-hidden bg-paper-50 p-6 text-ink-900 sm:p-10">
            <div className="absolute inset-3 border border-brand-900/20" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <p className="font-mono text-overline tracking-widest text-brand-700 uppercase">Academia de Ciberseguridad</p>
              <p className="font-display text-h3 font-bold">Certificado de aprobación</p>
              <p className="text-body-sm text-ink-600">Se certifica que</p>
              <p className="font-display text-h2-mobile font-extrabold md:text-h2">Nombre del alumno</p>
              <p className="text-body-sm text-ink-600">aprobó el curso</p>
              <p className="font-display text-h4 font-semibold">Fundamentos de seguridad de la información</p>
              <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t border-brand-900/15 pt-4 text-caption text-ink-500">
                <span>Ejemplo ilustrativo</span>
                <span className="font-mono">Código XXXX-XXXX-XXXX-XXXX</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
