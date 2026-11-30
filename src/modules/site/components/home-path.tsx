import Image from 'next/image'
import { CircleCheck } from 'lucide-react'
import { ButtonLink } from '@/shared/ui/button-link'
import { Container } from '@/shared/ui/container'

const steps = [
  { title: 'Elegís tu programa', text: 'Diplomatura, especialización, curso o seminario.' },
  { title: 'Solicitás la inscripción', text: 'La academia revisa tu solicitud y te confirma.' },
  { title: 'Cursás en el campus', text: 'Clases grabadas y en vivo, lecturas y materiales.' },
  { title: 'Te evaluamos', text: 'Instancias con nota, devoluciones y actas de calificaciones.' },
  {
    title: 'Acreditás tu formación',
    text: 'Certificado y analítico verificables con código único.',
  },
]

export function HomePathSection() {
  return (
    <section aria-labelledby="camino-titulo" className="bg-canvas py-16 md:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-raised">
            <Image
              src="/images/home/estudiante.jpg"
              alt="Alumna sonriendo mientras estudia con su computadora"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              data-parallax
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute -right-3 -bottom-3 -z-10 size-full rounded-3xl bg-brand-100 sm:-right-5 sm:-bottom-5"
          />
        </div>

        <div>
          <p className="font-mono text-overline text-brand-600 uppercase">
            Tu camino en la academia
          </p>
          <h2 id="camino-titulo" className="mt-3 text-h1-mobile text-fg sm:text-h1">
            De la inscripción al certificado, paso a paso
          </h2>
          <p className="mt-4 max-w-prose text-body-lg text-fg-secondary">
            Un recorrido académico claro, con seguimiento de tu avance y una acreditación que
            cualquier institución puede verificar.
          </p>
          <ol className="mt-8 flex flex-col gap-4">
            {steps.map((step) => (
              <li key={step.title} className="flex items-start gap-3">
                <CircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-brand-600" />
                <span>
                  <span className="block text-h4 text-fg">{step.title}</span>
                  <span className="text-body-sm text-fg-secondary">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
          <ButtonLink href="/inscripciones" variant="primary" className="mt-8">
            Conocé cómo inscribirte
          </ButtonLink>
        </div>
      </Container>
    </section>
  )
}
