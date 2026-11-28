import { Container } from '@/shared/ui/container'
import { SectionIntro } from '@/shared/ui/section-intro'
import { homeSections, platformEnvironments, practicalEnvironment } from '../content'

function environmentIndex(position: number) {
  return String(position).padStart(2, '0')
}

export function PlatformEnvironments() {
  return (
    <section
      id={homeSections.platform.id}
      aria-labelledby="plataforma-titulo"
      className="bg-subtle py-16 md:py-24 lg:py-32"
    >
      <Container>
        <SectionIntro
          centered
          overline="Una sola plataforma"
          titleId="plataforma-titulo"
          title="Aprender, enseñar y gestionar en un mismo lugar."
          description="Cuatro entornos integrados que comparten usuarios y datos, con funciones y permisos diferenciados para cada perfil."
        />
        <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {platformEnvironments.map((environment, index) => (
            <li key={environment.title} className="rounded-lg bg-surface p-6 shadow-card">
              <span className="font-mono text-caption text-fg-muted">
                {environmentIndex(index + 1)}
              </span>
              <h3 className="mt-8 text-h3">{environment.title}</h3>
              <p className="mt-2 text-body-sm text-fg-secondary">{environment.description}</p>
            </li>
          ))}
          <li className="rounded-lg border border-dashed border-line-strong p-6">
            <span className="font-mono text-caption text-fg-muted">
              {environmentIndex(platformEnvironments.length + 1)}
            </span>
            <h3 className="mt-8 text-h3 text-fg-secondary">
              {practicalEnvironment.title}
              <span className="sr-only">, {practicalEnvironment.stage.toLowerCase()}</span>
            </h3>
            <span
              aria-hidden="true"
              className="mt-2 inline-flex rounded-sm bg-status-neutral-bg px-2 py-0.5 font-mono text-overline text-status-neutral-fg uppercase"
            >
              {practicalEnvironment.stage}
            </span>
            <p className="mt-3 text-body-sm text-fg-muted">{practicalEnvironment.description}</p>
          </li>
        </ol>
      </Container>
    </section>
  )
}
