import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import { Award, BookOpen, GraduationCap, Mic, type LucideIcon } from 'lucide-react'
import { programTypeLabels, programTypeOrder, type ProgramType } from '@/modules/portal/labels'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'

const programTypeArt: Record<ProgramType, { photo: string; icon: LucideIcon }> = {
  diploma: { photo: '/images/programas/diplomaturas.webp', icon: GraduationCap },
  specialization: { photo: '/images/programas/especializaciones.webp', icon: Award },
  course: { photo: '/images/programas/cursos.webp', icon: BookOpen },
  seminar: { photo: '/images/programas/seminarios.webp', icon: Mic },
}

const studyPlan = [
  {
    title: 'Inscripción',
    text: 'Elegís una diplomatura, especialización, curso o seminario y solicitás tu lugar.',
  },
  {
    title: 'Cursada',
    text: 'Clases grabadas y en vivo con docentes en actividad, lecturas y materiales.',
  },
  {
    title: 'Evaluación',
    text: 'Instancias con nota, devoluciones del docente y actas de calificaciones.',
  },
  {
    title: 'Acreditación',
    text: 'Certificado y analítico con código único, verificables por cualquier institución.',
  },
]

type HomeHeroProps = { registrationEnabled: boolean; signInSlot?: ReactNode }

export function HomeHero({ registrationEnabled, signInSlot }: HomeHeroProps) {
  return (
    <section aria-labelledby="inicio-titulo" className="border-b border-line bg-canvas">
      <Container className="grid gap-12 pt-14 pb-12 md:pt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p
            className="flex animate-rise items-center gap-3 font-mono text-overline text-brand-600 uppercase"
            style={{ animationDelay: '0ms' }}
          >
            <span aria-hidden="true" className="h-px w-10 bg-brand-600" />
            Formación académica online
          </p>
          <h1
            id="inicio-titulo"
            className="mt-6 max-w-2xl animate-rise text-h1-mobile text-fg sm:text-h1"
            style={{ animationDelay: '80ms' }}
          >
            Ciberseguridad para la era de la{' '}
            <span className="text-brand-600">inteligencia artificial</span>.
          </h1>
          <p
            className="mt-6 max-w-xl animate-rise text-body-lg text-fg-secondary"
            style={{ animationDelay: '160ms' }}
          >
            Diplomaturas, especializaciones, cursos y seminarios dictados por docentes en actividad,
            con clases en vivo, evaluaciones con actas de calificaciones y certificados
            verificables.
          </p>

          <div
            className="mt-8 flex animate-rise flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            style={{ animationDelay: '240ms' }}
          >
            {registrationEnabled ? (
              <ButtonLink href="/registro" variant="primary">
                Crear mi cuenta
              </ButtonLink>
            ) : (
              <ButtonLink href="/inscripciones" variant="primary">
                Cómo inscribirme
              </ButtonLink>
            )}
            <ButtonLink href="/programas" variant="secondary">
              Ver la oferta académica
            </ButtonLink>
            {registrationEnabled && signInSlot ? <div className="sm:w-64">{signInSlot}</div> : null}
          </div>
          <p
            className="mt-4 animate-rise text-body-sm text-fg-secondary"
            style={{ animationDelay: '300ms' }}
          >
            ¿Ya sos parte de la academia?{' '}
            <Link href="/ingresar" className="text-label text-link hover:text-link-hover">
              Ingresá al campus
            </Link>
          </p>
        </div>

        <aside
          aria-labelledby="plan-titulo"
          className="animate-rise self-start rounded-2xl border border-line bg-surface p-6 sm:p-8 lg:col-span-5"
          style={{ animationDelay: '200ms' }}
        >
          <h2 id="plan-titulo" className="font-mono text-overline text-fg-muted uppercase">
            Cómo es tu formación
          </h2>
          <ol className="mt-5 flex flex-col">
            {studyPlan.map((step, index) => (
              <li
                key={step.title}
                className="grid grid-cols-[2.5rem_1fr] gap-x-3 border-t border-line py-4 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span className="font-display text-h3 text-brand-600 tabular-nums">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="block text-h4 text-fg">{step.title}</span>
                  <span className="mt-1 block text-body-sm text-fg-secondary">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </aside>
      </Container>

      <Container className="pb-14">
        <h2 className="sr-only">Tipos de programa</h2>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {programTypeOrder.map((type, index) => {
            const art = programTypeArt[type]
            return (
              <li
                key={type}
                className="animate-rise"
                style={{ animationDelay: `${360 + index * 70}ms` }}
              >
                <Link
                  href={`/programas?tipo=${programTypeLabels[type].slug}` as Route}
                  className="group flex h-full items-center gap-4 rounded-xl border border-line bg-surface p-3 transition duration-200 ease-out-quint hover:-translate-y-0.5 hover:border-line-strong hover:shadow-raised"
                >
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={art.photo}
                      alt=""
                      fill
                      sizes="64px"
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </span>
                  <span className="flex min-w-0 flex-col">
                    <span className="flex items-center gap-1.5 text-label text-fg">
                      <art.icon aria-hidden="true" className="size-4 text-brand-600" />
                      {programTypeLabels[type].plural}
                    </span>
                    <span className="text-caption text-fg-muted group-hover:text-link">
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
