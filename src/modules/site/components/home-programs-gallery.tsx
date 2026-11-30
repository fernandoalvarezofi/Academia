import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { ArrowUpRight } from 'lucide-react'
import { programTypeLabels, programTypeOrder, type ProgramType } from '@/modules/portal/labels'
import { Container } from '@/shared/ui/container'

const panels: Record<ProgramType, { photo: string; text: string }> = {
  diploma: {
    photo: '/images/home/aula-magna.jpg',
    text: 'Trayectos completos con evaluación y acreditación.',
  },
  specialization: {
    photo: '/images/home/centro-operaciones.jpg',
    text: 'Profundización en áreas específicas de la seguridad.',
  },
  course: {
    photo: '/images/home/profesional.jpg',
    text: 'Formación breve para actualizarte en un tema.',
  },
  seminar: {
    photo: '/images/home/seminario.jpg',
    text: 'Encuentros con especialistas en actividad.',
  },
}

const tilt = [
  'lg:[transform:rotateY(22deg)_translateZ(-40px)]',
  'lg:[transform:rotateY(8deg)]',
  'lg:[transform:rotateY(-8deg)]',
  'lg:[transform:rotateY(-22deg)_translateZ(-40px)]',
]

export function HomeProgramsGallery() {
  return (
    <section
      aria-labelledby="oferta-titulo"
      className="relative isolate overflow-hidden bg-ink-900 py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute top-10 left-1/4 -z-10 size-72 rounded-full bg-brand-600/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute right-1/4 bottom-0 -z-10 size-72 rounded-full bg-accent-300/20 blur-3xl"
      />

      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-overline text-accent-300 uppercase">Oferta académica</p>
          <h2
            id="oferta-titulo"
            className="mt-3 font-display text-h1-mobile font-extrabold tracking-tight uppercase md:text-h1"
          >
            Elegí cómo querés formarte
          </h2>
          <p className="mt-4 text-body-lg text-white/70">
            Cuatro formatos, un mismo estándar académico: docentes en actividad, evaluación formal y
            acreditación verificable.
          </p>
        </div>

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:[perspective:1400px]">
          {programTypeOrder.map((type, index) => {
            const panel = panels[type]
            return (
              <li
                key={type}
                className={`transition-transform duration-700 ease-out-quint lg:hover:[transform:rotateY(0deg)_translateZ(30px)] ${tilt[index]}`}
              >
                <Link
                  href={`/programas?tipo=${programTypeLabels[type].slug}` as Route}
                  data-spotlight
                  className="group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-3xl ring-1 ring-white/15"
                >
                  <Image
                    src={panel.photo}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="-z-10 object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent"
                  />
                  <span className="flex items-end justify-between gap-3 p-6">
                    <span>
                      <span className="block font-display text-h4 font-extrabold break-words uppercase">
                        {programTypeLabels[type].plural}
                      </span>
                      <span className="mt-1 block text-body-sm text-white/75">{panel.text}</span>
                    </span>
                    <span className="absolute top-5 right-5 inline-flex size-10 items-center justify-center rounded-full bg-white text-ink-900 transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight aria-hidden="true" className="size-5" />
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
