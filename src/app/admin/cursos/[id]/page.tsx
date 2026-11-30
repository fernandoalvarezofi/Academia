import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import { listCourseQuizzes } from '@/modules/assessments/admin'
import { createQuizAction } from '@/modules/assessments/actions'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getCourseOutline, listProgramOptions, listTeacherOptions } from '@/modules/courses/admin'
import {
  addLessonAction,
  addModuleAction,
  assignTeacherAction,
  linkProgramAction,
  setLessonScheduleAction,
  setLessonStatusAction,
} from '@/modules/courses/actions'
import { isoToLocalInput } from '@/shared/time/academy-time'
import { CourseForm } from '@/modules/courses/components/course-form'
import { MaterialUploader } from '@/modules/courses/components/material-uploader'
import { isLiveRoomEnabled } from '@/modules/live-classes/room'
import { getCourseGrading, getPrerequisites } from '@/modules/grading/services'
import { addPrerequisiteAction, removePrerequisiteAction } from '@/modules/grading/actions'
import { ActionForm } from '@/modules/grading/components/action-form'

export const metadata: Metadata = { title: 'Editar curso' }

const input = 'min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm'
const button = 'min-h-10 rounded-full px-4 text-label ring-1 ring-line ring-inset hover:bg-raised'
const lessonTypes = { video: 'Video', resource: 'Recurso', live_session: 'Clase en vivo' } as const

type Props = { params: Promise<{ id: string }> }

export default async function EditCoursePage({ params }: Props) {
  const { id } = await params
  const session = await requireRole(['admin', 'teacher'], `/admin/cursos/${id}`)
  if (!z.uuid().safeParse(id).success) notFound()
  const outline = await getCourseOutline(id)
  if (!outline) notFound()
  const isAdmin = session.profile.role === 'admin'
  const liveRoomEnabled = isLiveRoomEnabled()
  const [quizzes, grading, prerequisites, [teacherOptions, programOptions]] = await Promise.all([
    listCourseQuizzes(id),
    getCourseGrading(id),
    getPrerequisites(id),
    isAdmin
      ? Promise.all([listTeacherOptions(), listProgramOptions()])
      : Promise.resolve([[], []] as const),
  ])
  const hasGrading = Boolean(grading?.scheme)

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-h1-mobile sm:text-h1">{outline.course.title}</h1>
        <div className="flex flex-wrap gap-2">
          <Link
            href={`/admin/cursos/${id}/notas` as Route}
            className="inline-flex min-h-11 items-center rounded-full bg-action px-5 text-label text-fg-on-action hover:bg-action-hover"
          >
            Calificaciones
          </Link>
          <Link
            href={`/admin/cursos/${id}/alumnos` as Route}
            className="inline-flex min-h-11 items-center rounded-full px-5 text-label text-fg ring-1 ring-line ring-inset hover:bg-raised"
          >
            Alumnos y avance
          </Link>
        </div>
      </header>

      <section aria-labelledby="datos" className="flex flex-col gap-4">
        <h2 id="datos" className="text-h3">
          Datos del curso
        </h2>
        <CourseForm course={outline.course} />
      </section>

      <section aria-labelledby="contenido" className="flex flex-col gap-4">
        <h2 id="contenido" className="text-h3">
          Módulos y lecciones
        </h2>
        {outline.modules.map((module) => (
          <div key={module.id} className="rounded-lg border border-line bg-surface">
            <p className="border-b border-line px-5 py-3 text-h4">
              {module.position + 1}. {module.title}
            </p>
            <ul className="divide-y divide-line">
              {module.lessons.map((lesson) => (
                <li
                  key={lesson.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-body-sm"
                >
                  <span className="text-fg">
                    {lesson.title}{' '}
                    <span className="text-fg-muted">· {lessonTypes[lesson.type]}</span>
                    {lesson.type === 'live_session' && liveRoomEnabled ? (
                      <Link
                        href={`/admin/cursos/${id}/aula/${lesson.id}` as Route}
                        className="ml-3 text-label text-link hover:text-link-hover"
                      >
                        Abrir aula virtual
                      </Link>
                    ) : null}
                    {lesson.type === 'live_session' ? (
                      <Link
                        href={`/admin/cursos/${id}/asistencia/${lesson.id}` as Route}
                        className="ml-3 text-label text-link hover:text-link-hover"
                      >
                        Tomar asistencia
                      </Link>
                    ) : null}
                  </span>
                  <form action={setLessonStatusAction} className="flex items-center gap-3">
                    <input type="hidden" name="courseId" value={id} />
                    <input type="hidden" name="lessonId" value={lesson.id} />
                    <input
                      type="hidden"
                      name="status"
                      value={lesson.status === 'published' ? 'draft' : 'published'}
                    />
                    <span className="text-fg-muted">
                      {lesson.status === 'published' ? 'Publicada' : 'Borrador'}
                    </span>
                    <button type="submit" className="text-link hover:text-link-hover">
                      {lesson.status === 'published' ? 'Despublicar' : 'Publicar'}
                    </button>
                  </form>
                  {lesson.type === 'live_session' ? (
                    <form
                      action={setLessonScheduleAction}
                      className="flex w-full flex-wrap items-center gap-2"
                    >
                      <input type="hidden" name="courseId" value={id} />
                      <input type="hidden" name="lessonId" value={lesson.id} />
                      <label htmlFor={`horario-${lesson.id}`} className="text-fg-muted">
                        Horario (hora de Argentina)
                      </label>
                      <input
                        id={`horario-${lesson.id}`}
                        type="datetime-local"
                        name="scheduledAt"
                        defaultValue={isoToLocalInput(lesson.scheduled_at)}
                        className={input}
                      />
                      <button type="submit" className={button}>
                        Guardar horario
                      </button>
                    </form>
                  ) : null}
                  <div className="w-full">
                    <MaterialUploader courseId={id} lessonId={lesson.id} />
                  </div>
                </li>
              ))}
            </ul>
            <form
              action={addLessonAction}
              className="flex flex-wrap items-end gap-2 border-t border-line px-5 py-4"
            >
              <input type="hidden" name="courseId" value={id} />
              <input type="hidden" name="moduleId" value={module.id} />
              <input
                name="title"
                required
                maxLength={200}
                placeholder="Título de la lección"
                aria-label="Título de la lección"
                className={`${input} flex-1`}
              />
              <select
                name="type"
                aria-label="Tipo de lección"
                className={input}
                defaultValue="video"
              >
                <option value="video">Video</option>
                <option value="resource">Recurso</option>
                <option value="live_session">Clase en vivo</option>
              </select>
              <input
                name="videoId"
                maxLength={100}
                placeholder="ID de video (Bunny)"
                aria-label="ID de video de Bunny Stream"
                className={input}
              />
              <input
                name="url"
                maxLength={1000}
                placeholder="Enlace alternativo (opcional)"
                aria-label="Enlace alternativo de la clase en vivo"
                className={input}
              />
              <input
                type="datetime-local"
                name="scheduledAt"
                aria-label="Horario de la clase en vivo, hora de Argentina"
                className={input}
              />
              <button type="submit" className={button}>
                Agregar lección
              </button>
            </form>
          </div>
        ))}
        <form action={addModuleAction} className="flex gap-2">
          <input type="hidden" name="courseId" value={id} />
          <input
            name="title"
            required
            maxLength={200}
            placeholder="Nombre del nuevo módulo"
            aria-label="Nombre del nuevo módulo"
            className={`${input} flex-1`}
          />
          <button type="submit" className={button}>
            Agregar módulo
          </button>
        </form>
      </section>

      <section aria-labelledby="evaluaciones" className="flex flex-col gap-4">
        <div>
          <h2 id="evaluaciones" className="text-h3">
            Evaluaciones
          </h2>
          <p className="mt-1 text-body-sm text-fg-secondary">
            {hasGrading
              ? 'El curso usa el sistema de notas: el certificado se emite al cerrar el acta con el alumno aprobado.'
              : 'El certificado se emite al aprobar todas las evaluaciones publicadas. Si el curso no tiene evaluaciones, al completar todas las lecciones. Para usar notas finales y actas, activá el sistema de notas en Calificaciones.'}
          </p>
        </div>
        {quizzes.length > 0 ? (
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {quizzes.map((quiz) => (
              <li key={quiz.id}>
                <Link
                  href={`/admin/cursos/${id}/evaluaciones/${quiz.id}` as Route}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-body-sm hover:bg-raised"
                >
                  <span className="text-fg">{quiz.title}</span>
                  <span className="text-fg-muted">
                    {quiz.questionCount} preguntas · aprueba con {quiz.passing_score} % ·{' '}
                    {quiz.status === 'published' ? 'Publicada' : 'Borrador'}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
        <form action={createQuizAction} className="flex gap-2">
          <input type="hidden" name="courseId" value={id} />
          <input
            name="title"
            required
            maxLength={200}
            placeholder="Título de la nueva evaluación"
            aria-label="Título de la nueva evaluación"
            className={`${input} flex-1`}
          />
          <button type="submit" className={button}>
            Crear evaluación
          </button>
        </form>
      </section>

      <section aria-labelledby="correlativas" className="flex flex-col gap-3">
        <div>
          <h2 id="correlativas" className="text-h3">
            Correlativas
          </h2>
          <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
            El alumno ve el contenido de este curso recién cuando aprobó sus correlativas, es decir,
            cuando tiene el certificado de cada una.
          </p>
        </div>
        {prerequisites.required.length === 0 ? (
          <p className="text-body-sm text-fg-muted">Este curso no tiene correlativas.</p>
        ) : (
          <ul className="divide-y divide-line rounded-lg border border-line bg-surface">
            {prerequisites.required.map((course) => (
              <li
                key={course.id}
                className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 text-body-sm"
              >
                <span className="text-fg">{course.title}</span>
                {isAdmin ? (
                  <ActionForm
                    action={removePrerequisiteAction}
                    submitLabel="Quitar"
                    pendingLabel="Quitando…"
                    tone="danger"
                  >
                    <input type="hidden" name="courseId" value={id} />
                    <input type="hidden" name="requiredCourseId" value={course.id} />
                  </ActionForm>
                ) : null}
              </li>
            ))}
          </ul>
        )}
        {isAdmin && prerequisites.options.length > 0 ? (
          <ActionForm
            action={addPrerequisiteAction}
            submitLabel="Agregar correlativa"
            pendingLabel="Agregando…"
          >
            <input type="hidden" name="courseId" value={id} />
            <select
              name="requiredCourseId"
              aria-label="Curso correlativo"
              className={`${input} flex-1`}
            >
              {prerequisites.options.map((course) => (
                <option key={course.id} value={course.id}>
                  {course.title}
                </option>
              ))}
            </select>
          </ActionForm>
        ) : null}
      </section>

      {isAdmin ? (
        <section aria-labelledby="docentes" className="grid gap-8 md:grid-cols-2">
          <div className="flex flex-col gap-3">
            <h2 id="docentes" className="text-h3">
              Docentes
            </h2>
            <ul className="text-body-sm text-fg-secondary">
              {outline.teachers.length === 0 ? (
                <li>Sin docentes asignados.</li>
              ) : (
                outline.teachers.map((teacher) => <li key={teacher.id}>{teacher.fullName}</li>)
              )}
            </ul>
            {teacherOptions.length > 0 ? (
              <form action={assignTeacherAction} className="flex gap-2">
                <input type="hidden" name="courseId" value={id} />
                <select
                  name="teacherId"
                  aria-label="Docente a asignar"
                  className={`${input} flex-1`}
                >
                  {teacherOptions.map((teacher) => (
                    <option key={teacher.id} value={teacher.id}>
                      {teacher.fullName}
                    </option>
                  ))}
                </select>
                <button type="submit" className={button}>
                  Asignar
                </button>
              </form>
            ) : (
              <p className="text-body-sm text-fg-muted">
                Para asignar docentes, primero dales el rol de docente en Usuarios.
              </p>
            )}
          </div>
          <div className="flex flex-col gap-3">
            <h2 className="text-h3">Programas</h2>
            <ul className="text-body-sm text-fg-secondary">
              {outline.programs.length === 0 ? (
                <li>No forma parte de ningún programa.</li>
              ) : (
                outline.programs.map((program) => <li key={program.id}>{program.title}</li>)
              )}
            </ul>
            {programOptions.length > 0 ? (
              <form action={linkProgramAction} className="flex gap-2">
                <input type="hidden" name="courseId" value={id} />
                <select name="programId" aria-label="Programa" className={`${input} flex-1`}>
                  {programOptions.map((program) => (
                    <option key={program.id} value={program.id}>
                      {program.title}
                    </option>
                  ))}
                </select>
                <button type="submit" className={button}>
                  Agregar al programa
                </button>
              </form>
            ) : null}
          </div>
        </section>
      ) : null}
    </div>
  )
}
