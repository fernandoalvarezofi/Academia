import {
  BrainCircuit,
  Coins,
  Gavel,
  LockKeyhole,
  MessageSquareWarning,
  Network,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '@/shared/ui/container'

const axes: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageSquareWarning,
    title: 'Ciberacoso',
    text: 'Prevención, detección y abordaje de las violencias en entornos digitales.',
  },
  {
    icon: Gavel,
    title: 'Delitos informáticos y cibercrimen',
    text: 'Investigación, marco legal y respuesta ante delitos cometidos con tecnología.',
  },
  {
    icon: Coins,
    title: 'Cripto-activos y evidencia digital',
    text: 'Rastreo de activos digitales y tratamiento de la prueba electrónica.',
  },
  {
    icon: BrainCircuit,
    title: 'Inteligencia artificial y sociedad digital',
    text: 'Oportunidades, riesgos y uso responsable de la IA.',
  },
  {
    icon: LockKeyhole,
    title: 'Protección de datos personales',
    text: 'Privacidad, cumplimiento normativo y gestión segura de la información.',
  },
  {
    icon: Network,
    title: 'Proyectos TIC',
    text: 'Tecnología aplicada al fortalecimiento de instituciones y comunidades.',
  },
]

export function HomeAxes() {
  return (
    <section aria-labelledby="ejes-titulo" className="bg-canvas py-20 md:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="font-mono text-overline tracking-widest text-brand-600 uppercase">
            Ejes de acción
          </p>
          <h2
            id="ejes-titulo"
            className="mt-3 font-display text-h1-mobile font-bold tracking-tight text-fg md:text-h1"
          >
            Los desafíos que abordamos
          </h2>
          <p className="mt-4 text-body-lg text-fg-secondary">
            La formación de la academia se apoya en los ejes de trabajo del Laboratorio Cliclex
            frente a los problemas más urgentes de la ciberseguridad y la tecnología.
          </p>
        </div>
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {axes.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              data-spotlight
              className="rounded-3xl bg-ink-900 p-7 text-white ring-1 ring-white/10 transition-transform duration-300 ease-out-quint hover:-translate-y-1"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/10 text-accent-300 ring-1 ring-white/15">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-6 text-h4">{title}</h3>
              <p className="mt-2 text-body-sm text-white/70">{text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
