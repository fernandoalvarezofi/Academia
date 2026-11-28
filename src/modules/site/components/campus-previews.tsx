import { BadgeCheck, Check, CirclePlay, FileText, Presentation } from 'lucide-react'
import type { ReactNode } from 'react'

type PreviewPanelProps = {
  viewName: string
  label: string
  children: ReactNode
}

export function PreviewPanel({ viewName, label, children }: PreviewPanelProps) {
  return (
    <figure className="h-full rounded-xl bg-canvas p-2 shadow-raised ring-1 ring-line-strong">
      <div
        role="img"
        aria-label={label}
        data-theme="light"
        className="overflow-hidden rounded-lg bg-subtle text-fg"
      >
        <div aria-hidden="true">{children}</div>
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-2 pt-3 pb-1 font-mono text-caption text-fg-muted">
        <span>{viewName}</span>
        <span>Vista de demostración</span>
      </figcaption>
    </figure>
  )
}

function ProgressTrack({ widthClass }: { widthClass: string }) {
  return (
    <span className="mt-2 block h-1.5 rounded-full bg-sunken">
      <span className={`block h-full rounded-full bg-action ${widthClass}`} />
    </span>
  )
}

const demoCourses = [
  { title: 'Curso de ejemplo B', status: '75 % completado', widthClass: 'w-3/4' },
  { title: 'Curso de ejemplo C', status: 'Completado', widthClass: 'w-full' },
] as const

export function CampusHomePreview() {
  return (
    <div className="grid gap-4 p-4 sm:grid-cols-5 sm:p-5">
      <div className="rounded-lg bg-surface p-4 shadow-card sm:col-span-3">
        <p className="font-mono text-overline text-fg-muted uppercase">Seguí donde dejaste</p>
        <p className="mt-2 text-body-sm font-semibold">Curso de ejemplo A</p>
        <p className="text-caption text-fg-secondary">Lección 3 de 8</p>
        <ProgressTrack widthClass="w-2/5" />
        <span className="mt-4 inline-flex h-8 items-center rounded-full bg-action px-4 text-label text-fg-on-action">
          Continuar
        </span>
      </div>
      <div className="rounded-lg bg-surface p-4 shadow-card sm:col-span-2">
        <p className="font-mono text-overline text-fg-muted uppercase">Mensajes</p>
        <p className="mt-2 text-body-sm font-semibold">Respuesta de tu docente</p>
        <p className="mt-1 line-clamp-2 text-caption text-fg-secondary">
          Consulta sobre la lección 2 del curso de ejemplo.
        </p>
      </div>
      <div className="sm:col-span-5">
        <p className="font-mono text-overline text-fg-muted uppercase">Mis cursos</p>
        <ul className="mt-2 divide-y divide-line border-y border-line">
          {demoCourses.map((course) => (
            <li key={course.title} className="py-3">
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-body-sm font-semibold">{course.title}</span>
                <span className="shrink-0 text-caption text-fg-secondary">{course.status}</span>
              </div>
              <ProgressTrack widthClass={course.widthClass} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const demoMaterials = [
  { name: 'Material de ejemplo', format: 'PDF', icon: FileText },
  { name: 'Presentación de ejemplo', format: 'PPT', icon: Presentation },
] as const

const demoSyllabus = [
  { title: 'Lección 1', isDone: true },
  { title: 'Lección 2', isDone: true },
  { title: 'Lección 3', isDone: false },
] as const

export function LessonPreview() {
  return (
    <div className="grid sm:grid-cols-3">
      <div className="p-4 sm:col-span-2 sm:p-5">
        <div className="flex aspect-video items-center justify-center rounded-md bg-media">
          <CirclePlay size={36} strokeWidth={1.25} className="text-fg-inverse" />
        </div>
        <p className="mt-4 font-mono text-overline text-fg-muted uppercase">Módulo 1 · Lección 3</p>
        <p className="mt-1 text-h4">Título de ejemplo</p>
        <ul className="mt-3 space-y-2">
          {demoMaterials.map((material) => (
            <li
              key={material.name}
              className="flex items-center gap-3 rounded-md border border-line bg-surface px-3 py-2"
            >
              <material.icon size={16} strokeWidth={1.5} className="shrink-0 text-fg-secondary" />
              <span className="truncate text-caption">{material.name}</span>
              <span className="ml-auto font-mono text-overline text-fg-muted">
                {material.format}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div className="hidden border-l border-line p-4 sm:block">
        <p className="font-mono text-overline text-fg-muted uppercase">Temario</p>
        <ol className="mt-3 space-y-1">
          {demoSyllabus.map((lesson) => (
            <li
              key={lesson.title}
              className={`flex items-center gap-2 rounded-md px-2 py-2 text-caption ${
                lesson.isDone ? 'text-fg-secondary' : 'bg-selected text-fg-accent'
              }`}
            >
              {lesson.isDone ? (
                <Check size={14} strokeWidth={1.5} className="shrink-0 text-status-success-icon" />
              ) : (
                <span className="size-3.5 shrink-0 rounded-full border border-focus" />
              )}
              {lesson.title}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

const demoAnswers = [
  { text: 'Opción de ejemplo A', isChosen: false },
  { text: 'Opción de ejemplo B', isChosen: true },
  { text: 'Opción de ejemplo C', isChosen: false },
] as const

export function AssessmentPreview() {
  return (
    <div className="grid gap-4 p-4 sm:grid-cols-2 sm:p-5">
      <div className="rounded-lg bg-surface p-4 shadow-card">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-overline text-fg-muted uppercase">Pregunta 4 de 10</p>
          <span className="font-mono text-caption text-fg-secondary">12:40</span>
        </div>
        <p className="mt-2 text-body-sm font-semibold">Pregunta de ejemplo</p>
        <ul className="mt-3 space-y-2">
          {demoAnswers.map((answer) => (
            <li
              key={answer.text}
              className={`flex items-center gap-2 rounded-md border px-3 py-2 text-caption ${
                answer.isChosen ? 'border-focus bg-selected' : 'border-line'
              }`}
            >
              <span
                className={`size-3.5 shrink-0 rounded-full border ${
                  answer.isChosen ? 'border-4 border-focus' : 'border-line-control'
                }`}
              />
              {answer.text}
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col justify-between gap-4 rounded-lg bg-surface p-4 shadow-card">
        <div>
          <p className="font-mono text-overline text-fg-muted uppercase">Certificado</p>
          <p className="mt-2 text-body-sm font-semibold">Curso de ejemplo A</p>
          <span className="mt-2 inline-flex items-center gap-1 rounded-sm bg-status-success-bg px-2 py-0.5 text-caption font-medium text-status-success-fg">
            <BadgeCheck size={14} strokeWidth={1.5} />
            Aprobado
          </span>
        </div>
        <p className="border-t border-line pt-3 font-mono text-caption text-fg-muted">
          Código <span className="text-fg">DEMO-0000-0000</span>
        </p>
      </div>
    </div>
  )
}
