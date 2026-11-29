import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Presentation,
  Target,
  type LucideIcon,
} from 'lucide-react'
import { programTypeLabels, programTypeOrder, type ProgramType } from '@/modules/portal/labels'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'
import { LightSweep } from '@/shared/ui/light-sweep'

const programTypeIcons: Record<ProgramType, LucideIcon> = {
  diploma: GraduationCap,
  specialization: Target,
  course: BookOpen,
  seminar: Presentation,
}

type HomeHeroProps = { registrationEnabled: boolean; signInSlot?: ReactNode }

export function HomeHero({ registrationEnabled, signInSlot }: HomeHeroProps) {
  return (
    <section aria-labelledby="inicio-titulo" className="bg-canvas">
      <Container className="grid gap-12 pt-14 pb-10 md:pt-20 md:pb-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7">
          <h1 id="inicio-titulo" className="text-display-mobile text-fg md:text-display">
            Aprendé <span className="text-brand-600">ciberseguridad</span> con docentes expertos.
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-fg-secondary">
            La academia online de ciberseguridad: diplomaturas, especializaciones, cursos y
            seminarios con clases en vivo, evaluaciones y certificados verificables.
          </p>
          <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="Tipos de programa">
            {programTypeOrder.map((type) => {
              const Icon = programTypeIcons[type]
              return (
                <li key={type}>
                  <Link
                    href={`/programas?tipo=${programTypeLabels[type].slug}` as Route}
                    className="group inline-flex min-h-11 items-center gap-2.5 rounded-full bg-surface py-1.5 pr-4 pl-1.5 text-label text-fg shadow-raised ring-1 ring-line transition duration-200 ease-out-quint hover:-translate-y-0.5 hover:bg-brand-900 hover:text-white hover:ring-brand-900"
                  >
                    <span className="inline-flex size-8 items-center justify-center rounded-full bg-brand-900 text-accent-300 transition-colors duration-200 group-hover:bg-accent-400/20">
                      <Icon aria-hidden="true" className="size-4" strokeWidth={2} />
                    </span>
                    {programTypeLabels[type].plural}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="-ml-1 size-0 text-accent-300 transition-all duration-200 group-hover:ml-0 group-hover:size-4"
                    />
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-3xl surface-dark p-6 shadow-[0_24px_60px_-28px_rgb(21_30_29/0.35)] ring-1 ring-line sm:p-8">
            <p className="text-h3 text-fg">
              {registrationEnabled ? 'Creá tu cuenta y empezá hoy' : 'Empezá tu formación'}
            </p>
            <p className="mt-2 text-body-sm text-fg-secondary">
              {registrationEnabled
                ? 'Con tu cuenta solicitás la inscripción a cualquier programa con convocatoria abierta.'
                : 'Conocé la oferta y los pasos para inscribirte en un programa.'}
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {registrationEnabled ? signInSlot : null}
              {registrationEnabled ? (
                <ButtonLink href="/registro" variant="primary" className="w-full">
                  Crear cuenta con mi correo
                </ButtonLink>
              ) : (
                <ButtonLink href="/inscripciones" variant="primary" className="w-full">
                  Cómo inscribirme
                </ButtonLink>
              )}
              <ButtonLink href="/programas" variant="secondary" className="w-full">
                Ver programas
              </ButtonLink>
            </div>
            <p className="mt-5 text-center text-body-sm text-fg-secondary">
              ¿Ya tenés cuenta?{' '}
              <Link href="/ingresar" className="text-label text-link hover:text-link-hover">
                Ingresá
              </Link>
            </p>
            <LightSweep />
          </div>
        </div>
      </Container>
    </section>
  )
}
