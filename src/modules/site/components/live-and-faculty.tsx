import { UserRound } from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { DemoBadge } from '@/shared/ui/demo-label'
import { SimpleRows } from '@/shared/ui/feature-rows'
import { SectionIntro } from '@/shared/ui/section-intro'
import { homeSectionIds, liveClassRows } from '../content'
import type { TeacherPreview } from '../home-content'

const MAX_TEACHERS = 4

type LiveAndFacultyProps = {
  teachers: TeacherPreview[]
  isDemo: boolean
}

function FacultyRow({ teachers, isDemo }: LiveAndFacultyProps) {
  return (
    <div className="mt-8 border-t border-line pt-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h4 className="font-mono text-overline text-fg-muted uppercase">Cuerpo docente</h4>
        {isDemo && <DemoBadge />}
      </div>
      <ul className="mt-5 grid gap-5 sm:grid-cols-2">
        {teachers.slice(0, MAX_TEACHERS).map((teacher) => (
          <li key={teacher.id} className="flex items-center gap-4">
            <span
              aria-hidden="true"
              className="flex size-12 shrink-0 items-center justify-center rounded-full bg-surface text-fg-muted ring-1 ring-line"
            >
              <UserRound size={22} strokeWidth={1.5} />
            </span>
            <div className="min-w-0">
              <p className="text-body-sm font-semibold text-fg">{teacher.name}</p>
              <p className="text-caption text-fg-secondary">{teacher.specialty}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

const blockClasses = 'rounded-lg bg-raised p-6 shadow-card md:p-8'

export function LiveAndFaculty({ teachers, isDemo }: LiveAndFacultyProps) {
  return (
    <section
      id={homeSectionIds.live}
      aria-labelledby="en-vivo-titulo"
      className="bg-subtle py-20 md:py-28 lg:py-32"
    >
      <Container>
        <SectionIntro
          centered
          overline="Clases y docentes"
          titleId="en-vivo-titulo"
          title="Aprendés con docentes, en vivo y a tu ritmo."
          description="Clases grabadas para estudiar cuando quieras, encuentros en vivo con tus docentes y un canal directo para tus consultas."
        />
        <div className="mt-12 grid gap-4 md:mt-16 lg:grid-cols-2">
          <article className={blockClasses}>
            <p className="font-mono text-overline text-fg-muted uppercase">En vivo</p>
            <h3 className="mt-4 text-h3 text-fg">Clases sincrónicas por Zoom o Meet</h3>
            <div className="mt-6">
              <SimpleRows rows={liveClassRows} />
            </div>
          </article>
          <article className={blockClasses}>
            <p className="font-mono text-overline text-fg-muted uppercase">Docentes</p>
            <h3 className="mt-4 text-h3 text-fg">Consultas privadas con tus docentes</h3>
            <p className="mt-4 text-body text-fg-secondary">
              Escribí a tus docentes desde cada curso o lección. Las respuestas quedan en tu campus
              y te avisamos por correo.
            </p>
            {teachers.length > 0 && <FacultyRow teachers={teachers} isDemo={isDemo} />}
          </article>
        </div>
      </Container>
    </section>
  )
}
