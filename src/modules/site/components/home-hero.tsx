import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import type { ReactNode } from 'react'
import { Award, BookOpen, GraduationCap, Mic, type LucideIcon } from 'lucide-react'
import { programTypeLabels, programTypeOrder, type ProgramType } from '@/modules/portal/labels'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'

const programTypeArt: Record<ProgramType, { photo: string; icon: LucideIcon; dark: boolean }> = {
  diploma: { photo: '/images/programas/diplomaturas.webp', icon: GraduationCap, dark: false },
  specialization: {
    photo: '/images/programas/especializaciones.webp',
    icon: Award,
    dark: true,
  },
  course: { photo: '/images/programas/cursos.webp', icon: BookOpen, dark: true },
  seminar: { photo: '/images/programas/seminarios.webp', icon: Mic, dark: false },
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
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Tipos de programa">
            {programTypeOrder.map((type) => {
              const art = programTypeArt[type]
              return (
                <li key={type}>
                  <Link
                    href={`/programas?tipo=${programTypeLabels[type].slug}` as Route}
                    className={`group flex h-full flex-col overflow-hidden rounded-xl ring-1 ring-line transition duration-200 ease-out-quint hover:-translate-y-1 hover:shadow-raised ${art.dark ? 'bg-brand-900 text-white' : 'bg-surface text-fg'}`}
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden">
                      <Image
                        src={art.photo}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 150px, (min-width: 640px) 25vw, 50vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-brand-900/60 via-brand-900/10 to-transparent"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute bottom-2 left-2 inline-flex size-7 items-center justify-center rounded-full bg-white/90 text-brand-900"
                      >
                        <art.icon className="size-4" strokeWidth={2} />
                      </span>
                    </span>
                    <span className="flex flex-col items-center gap-2 px-1 pt-3 pb-4 text-center">
                      <span className="font-display text-overline font-extrabold tracking-normal uppercase">
                        {programTypeLabels[type].plural}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-0.5 w-6 transition-all duration-200 group-hover:w-10 ${art.dark ? 'bg-white' : 'bg-brand-900'}`}
                      />
                    </span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl surface-dark p-6 shadow-[0_24px_60px_-28px_rgb(21_30_29/0.35)] ring-1 ring-line sm:p-8">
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
          </div>
        </div>
      </Container>
    </section>
  )
}
