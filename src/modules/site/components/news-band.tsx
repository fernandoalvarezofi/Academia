import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Container } from '@/shared/ui/container'

export function NewsBand() {
  return (
    <section aria-labelledby="actualidad-titulo" className="bg-canvas py-20 md:py-28">
      <Container>
        <div
          data-spotlight
          className="relative grid overflow-hidden rounded-[2rem] bg-ink-900 text-white lg:grid-cols-2"
        >
          <div className="relative z-10 px-6 py-14 sm:px-10 md:py-16 lg:px-14">
            <p className="font-mono text-overline tracking-widest text-accent-300 uppercase">
              Novedades
            </p>
            <h2
              id="actualidad-titulo"
              className="mt-3 font-display text-h1-mobile font-bold tracking-tight md:text-h1"
            >
              Actualidad en ciberseguridad
            </h2>
            <p className="mt-5 max-w-prose text-body-lg text-white/75">
              Seguí las novedades de la academia y las investigaciones que publica sobre seguridad
              digital: actividades, convocatorias, análisis y publicaciones para mantenerte al día.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/noticias"
                className="group inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-label text-ink-900 transition-colors hover:bg-brand-50"
              >
                Ver noticias
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:rotate-45"
                />
              </Link>
              <Link
                href="/investigaciones"
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-label text-white ring-1 ring-white/30 transition-colors ring-inset hover:bg-white/10"
              >
                Investigaciones
              </Link>
            </div>
          </div>
          <div className="relative min-h-72 overflow-hidden">
            <Image
              src="/images/home/equipo-seguridad.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              data-parallax
            />
            <span
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/20 to-transparent"
            />
          </div>
        </div>
      </Container>
    </section>
  )
}
