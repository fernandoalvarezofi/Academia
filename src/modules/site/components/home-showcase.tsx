import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, BadgeCheck } from 'lucide-react'
import { Container } from '@/shared/ui/container'

export function MissionBand() {
  return (
    <section aria-labelledby="mision-titulo" className="bg-canvas py-20 md:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-raised">
          <Image
            src="/images/home/centro-operaciones.jpg"
            alt="Analista trabajando frente a varias pantallas en un centro de operaciones de seguridad"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            data-parallax
          />
        </div>
        <div>
          <p className="font-mono text-overline tracking-widest text-brand-600 uppercase">
            Nuestra misión
          </p>
          <h2
            id="mision-titulo"
            className="mt-3 font-display text-h1-mobile font-bold tracking-tight text-fg md:text-h1"
          >
            Ciberseguridad con compromiso
          </h2>
          <p className="mt-5 max-w-prose text-body-lg text-fg-secondary">
            Creemos que la seguridad digital es una responsabilidad compartida. Formamos
            profesionales capaces de prevenir, detectar y responder a incidentes, con una mirada
            ética y al servicio de las personas y las instituciones que confían en la tecnología.
          </p>
          <Link
            href="/autoridades"
            className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ink-900 px-6 text-label text-white transition-colors hover:bg-ink-700"
          >
            Conocé la institución
            <ArrowUpRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:rotate-45"
            />
          </Link>
        </div>
      </Container>
    </section>
  )
}

export function CertificateHighlight() {
  return (
    <section
      aria-labelledby="destacado-titulo"
      className="relative isolate overflow-hidden bg-ink-900 py-20 text-white md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute -top-20 right-1/4 -z-10 size-96 rounded-full bg-brand-600/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-10 -z-10 size-72 rounded-full bg-accent-300/15 blur-3xl"
      />
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-overline tracking-widest text-accent-300 uppercase">
            Acreditación
          </p>
          <h2
            id="destacado-titulo"
            className="mt-3 font-display text-h1-mobile font-bold tracking-tight md:text-h1"
          >
            Cada certificado, verificable en segundos
          </h2>
          <p className="mt-5 text-body-lg text-white/75">
            Al aprobar se emite un certificado con código único. Empleadores e instituciones pueden
            comprobar su autenticidad desde la página de validación, sin trámites ni intermediarios.
          </p>
          <Link
            href="/certificados"
            className="group mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-label text-ink-900 transition-colors hover:bg-brand-50"
          >
            Validar un certificado
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
        <div className="lg:col-span-7">
          <div
            role="img"
            aria-label="Ejemplo ilustrativo de un certificado de aprobación"
            data-spotlight
            className="relative overflow-hidden rounded-3xl bg-white p-6 text-ink-900 shadow-[0_40px_80px_-30px_rgb(0_0_0/0.7)] sm:p-10"
          >
            <div className="absolute inset-3 rounded-2xl border border-ink-900/10" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                <BadgeCheck className="size-6" />
              </span>
              <p className="font-mono text-overline tracking-widest text-brand-700 uppercase">
                Academia de Ciberseguridad
              </p>
              <p className="font-display text-h3 font-bold">Certificado de aprobación</p>
              <p className="text-body-sm text-ink-500">Se certifica que</p>
              <p className="font-display text-h2-mobile font-bold md:text-h2">Nombre del alumno</p>
              <p className="text-body-sm text-ink-500">aprobó el curso</p>
              <p className="font-display text-h4 font-semibold">
                Fundamentos de seguridad de la información
              </p>
              <div className="mt-4 flex w-full flex-wrap items-center justify-between gap-2 border-t border-ink-900/10 pt-4 text-caption text-ink-500">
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
