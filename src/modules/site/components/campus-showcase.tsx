import { Container } from '@/shared/ui/container'
import { PhoneFrame } from '@/shared/ui/device-frame'
import { LabeledRows } from '@/shared/ui/feature-rows'
import { SectionIntro } from '@/shared/ui/section-intro'
import { campusFeatures, homeSections } from '../content'

const demoCourses = [
  { title: 'Curso de ejemplo A', progressLabel: '40 % completado', progressClass: 'w-2/5' },
  { title: 'Curso de ejemplo B', progressLabel: 'Completado', progressClass: 'w-full' },
] as const

function ProgressTrack({ progressClass }: { progressClass: string }) {
  return (
    <span className="mt-2 block h-1.5 rounded-full bg-line">
      <span className={`block h-full rounded-full bg-action ${progressClass}`} />
    </span>
  )
}

function CampusPhonePreview() {
  return (
    <div className="flex flex-1 flex-col gap-4 px-4 pt-4 pb-5">
      <div className="flex items-center justify-between">
        <span className="font-mono text-overline text-fg-accent uppercase">Campus</span>
        <span className="flex size-8 items-center justify-center rounded-full bg-sunken text-caption font-bold text-fg-secondary">
          AD
        </span>
      </div>
      <p className="text-h4">Hola, Alumno Demo</p>
      <div className="rounded-lg bg-surface p-4 shadow-card">
        <p className="font-mono text-overline text-fg-muted uppercase">Seguí donde dejaste</p>
        <p className="mt-2 text-body-sm font-semibold">Curso de ejemplo A</p>
        <p className="text-caption text-fg-secondary">Lección 3 de 8</p>
        <ProgressTrack progressClass="w-2/5" />
        <span className="mt-4 flex h-8 items-center justify-center rounded-full bg-action text-label text-fg-on-action">
          Continuar
        </span>
      </div>
      <p className="font-mono text-overline text-fg-muted uppercase">Mis cursos</p>
      <ul className="divide-y divide-line border-y border-line">
        {demoCourses.map((course) => (
          <li key={course.title} className="py-3">
            <p className="text-body-sm font-semibold">{course.title}</p>
            <ProgressTrack progressClass={course.progressClass} />
            <p className="mt-1 text-caption text-fg-secondary">{course.progressLabel}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function CampusShowcase() {
  return (
    <section
      id={homeSections.campus.id}
      aria-labelledby="campus-titulo"
      className="py-16 md:py-24 lg:py-32"
    >
      <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <PhoneFrame label="Maqueta del panel del campus del alumno con datos de demostración: curso para retomar y lista de cursos con su avance.">
            <CampusPhonePreview />
          </PhoneFrame>
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <SectionIntro
            overline="Campus"
            titleId="campus-titulo"
            title={
              <>
                Estudiá. Avanzá. <span className="text-fg-accent">Retomá.</span>
              </>
            }
            description="Un espacio personal para cursar: tus cursos, tu avance y todo lo que necesitás en cada clase."
          />
          <div className="mt-10">
            <LabeledRows rows={campusFeatures} />
          </div>
        </div>
      </Container>
    </section>
  )
}
