import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export function NewsBand() {
  return (
    <section aria-labelledby="actualidad-titulo" className="bg-canvas">
      <div className="grid lg:grid-cols-3">
        <div className="relative min-h-64 overflow-hidden lg:min-h-0">
          <Image
            src="/images/noticias/banda.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover"
          />
          <span aria-hidden="true" className="absolute inset-0 bg-navy-900/25" />
        </div>
        <div className="bg-navy-800 px-6 py-14 text-white sm:px-10 md:py-20 lg:col-span-2 lg:px-16">
          <div className="max-w-3xl">
            <h2
              id="actualidad-titulo"
              className="font-display text-h2-mobile font-extrabold tracking-tight uppercase md:text-h2"
            >
              Actualidad en ciberseguridad
            </h2>
            <p className="mt-5 text-body-lg text-white/85">
              Seguí las novedades de la academia y las investigaciones que publica sobre seguridad
              digital: actividades, convocatorias, análisis y publicaciones para mantenerte al día
              en un campo que cambia todos los días.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/noticias"
                className="inline-flex min-h-12 items-center gap-3 bg-white px-6 text-label font-bold tracking-wide text-navy-800 uppercase transition-colors duration-150 hover:bg-brand-50"
              >
                Ver noticias
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
              <Link
                href="/investigaciones"
                className="inline-flex min-h-12 items-center gap-3 px-6 text-label font-bold tracking-wide text-white uppercase ring-1 ring-white/50 transition-colors duration-150 ring-inset hover:bg-white/10"
              >
                Investigaciones
                <ArrowUpRight aria-hidden="true" size={18} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
