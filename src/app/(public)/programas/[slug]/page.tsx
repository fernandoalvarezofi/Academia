import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import type { Route } from 'next'
import { notFound } from 'next/navigation'
import {
  Award,
  BookOpen,
  ChevronDown,
  CirclePlay,
  Clock,
  FileCheck2,
  FileText,
  Fingerprint,
  Layers,
  MonitorPlay,
  Radio,
  Users,
  type LucideIcon,
} from 'lucide-react'
import { Container } from '@/shared/ui/container'
import { EnrollmentBox } from '@/modules/enrollments/components/enrollment-box'
import { getPublishedProgram, type OutlineLesson } from '@/modules/portal/services'
import { formatHours, programTypeLabels, type ProgramType } from '@/modules/portal/labels'

type Props = { params: Promise<{ slug: string }> }

const typePhotos: Record<ProgramType, string> = {
  diploma: '/images/home/aula-magna.jpg',
  specialization: '/images/home/centro-operaciones.jpg',
  course: '/images/home/profesional.jpg',
  seminar: '/images/home/seminario.jpg',
}

const lessonIcons: Record<OutlineLesson['type'], LucideIcon> = {
  video: CirclePlay,
  resource: FileText,
  live_session: Radio,
}

const includes: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MonitorPlay,
    title: 'Clases grabadas',
    text: 'Disponibles en el campus para verlas a tu ritmo.',
  },
  { icon: Radio, title: 'Clases en vivo', text: 'Encuentros con tus docentes en horario fijo.' },
  {
    icon: FileCheck2,
    title: 'Evaluación formal',
    text: 'Instancias con nota, devoluciones y actas.',
  },
  {
    icon: Fingerprint,
    title: 'Certificado verificable',
    text: 'Con código único de validación pública.',
  },
  { icon: Users, title: 'Consultas a docentes', text: 'Mensajería privada dentro de cada curso.' },
  { icon: Award, title: 'Analítico', text: 'Registro académico de los cursos aprobados.' },
]

function formatDuration(seconds: number): string | null {
  if (seconds <= 0) return null
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes} min`
  return `${Math.floor(minutes / 60)} h ${String(minutes % 60).padStart(2, '0')} min`
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const program = await getPublishedProgram(slug)
  return program
    ? { title: program.title, description: program.summary ?? undefined }
    : { title: 'Programa no encontrado' }
}

export default async function ProgramPage({ params }: Props) {
  const { slug } = await params
  const program = await getPublishedProgram(slug)
  if (!program) notFound()

  const labels = programTypeLabels[program.type]
  const paragraphs = (program.description ?? '')
    .split(/\n{2,}/)
    .map((text) => text.trim())
    .filter(Boolean)
  const lessonTotal = program.courses.reduce((sum, course) => sum + course.lessonCount, 0)
  const hours = formatHours(program.hours)
  const facts: { icon: LucideIcon; label: string }[] = [
    { icon: Layers, label: labels.singular },
    ...(program.courses.length > 0
      ? [
          {
            icon: BookOpen,
            label: `${program.courses.length} ${program.courses.length === 1 ? 'curso' : 'cursos'}`,
          },
        ]
      : []),
    ...(lessonTotal > 0 ? [{ icon: CirclePlay, label: `${lessonTotal} clases` }] : []),
    ...(hours ? [{ icon: Clock, label: hours }] : []),
    { icon: Fingerprint, label: 'Certificado verificable' },
  ]

  return (
    <article className="bg-canvas">
      <section className="relative isolate overflow-hidden bg-ink-900 text-white">
        <div
          aria-hidden="true"
          className="absolute top-10 left-1/4 -z-10 size-96 rounded-full bg-brand-600/50 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="absolute right-1/4 bottom-0 -z-10 size-80 rounded-full bg-accent-300/20 blur-3xl"
        />
        <Container className="grid gap-10 py-12 md:py-16 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <nav aria-label="Ruta de navegación" className="text-body-sm text-white/70">
              <Link href="/programas" className="hover:text-white">
                Programas
              </Link>
              <span aria-hidden="true" className="mx-2">
                /
              </span>
              <Link href={`/programas?tipo=${labels.slug}` as Route} className="hover:text-white">
                {labels.plural}
              </Link>
            </nav>
            <p className="mt-6 inline-flex rounded-full bg-accent-300 px-3 py-1 text-caption font-semibold text-ink-900 uppercase">
              {labels.singular}
            </p>
            <h1 className="mt-4 font-display text-h1-mobile font-bold tracking-tight md:text-h1">
              {program.title}
            </h1>
            {program.summary ? (
              <p className="mt-4 max-w-2xl text-body-lg text-white/75">{program.summary}</p>
            ) : null}
            <ul className="mt-8 flex flex-wrap gap-2">
              {facts.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-body-sm ring-1 ring-white/15"
                >
                  <Icon aria-hidden="true" className="size-4 text-accent-300" />
                  {label}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-3xl ring-1 ring-white/15 lg:col-span-5 lg:block">
            <Image
              src={program.coverUrl ?? typePhotos[program.type]}
              alt=""
              fill
              priority
              sizes="40vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <Container className="grid gap-12 py-12 md:py-16 lg:grid-cols-12">
        <div className="flex flex-col gap-14 lg:col-span-8">
          <section aria-labelledby="incluye-titulo">
            <h2 id="incluye-titulo" className="text-h2-mobile text-fg md:text-h2">
              Qué incluye
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {includes.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex gap-4 rounded-2xl border border-line bg-surface p-5"
                >
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <span>
                    <span className="block text-h4 text-fg">{title}</span>
                    <span className="mt-1 block text-body-sm text-fg-secondary">{text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          {paragraphs.length > 0 ? (
            <section aria-labelledby="sobre-titulo">
              <h2 id="sobre-titulo" className="text-h2-mobile text-fg md:text-h2">
                Sobre {program.type === 'course' ? 'el curso' : 'el programa'}
              </h2>
              <div className="mt-5 flex max-w-prose flex-col gap-4 text-body-lg text-fg-secondary">
                {paragraphs.map((text, index) => (
                  <p key={index}>{text}</p>
                ))}
              </div>
            </section>
          ) : null}

          <section aria-labelledby="temario-titulo">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 id="temario-titulo" className="text-h2-mobile text-fg md:text-h2">
                Temario
              </h2>
              <p className="text-body-sm text-fg-muted">
                {program.courses.length} {program.courses.length === 1 ? 'curso' : 'cursos'}
                {lessonTotal > 0 ? ` · ${lessonTotal} clases` : ''}
              </p>
            </div>
            {program.courses.length === 0 ? (
              <p className="mt-4 text-body text-fg-secondary">
                Los cursos de este programa se publicarán próximamente.
              </p>
            ) : (
              <ol className="mt-6 flex flex-col gap-3">
                {program.courses.map((course, index) => {
                  const seconds = course.modules
                    .flatMap((item) => item.lessons)
                    .reduce((sum, lesson) => sum + (lesson.durationSeconds ?? 0), 0)
                  const meta = [
                    course.lessonCount > 0 ? `${course.lessonCount} clases` : null,
                    formatDuration(seconds),
                    formatHours(course.hours),
                  ].filter(Boolean)
                  return (
                    <li key={course.id}>
                      <details
                        open={index === 0}
                        className="group overflow-hidden rounded-2xl border border-line bg-surface open:shadow-raised"
                      >
                        <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
                          <span className="font-display text-h3 text-brand-600 tabular-nums">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-h4 text-fg">{course.title}</span>
                            {meta.length > 0 ? (
                              <span className="mt-0.5 block text-caption text-fg-muted">
                                {meta.join(' · ')}
                              </span>
                            ) : null}
                          </span>
                          <ChevronDown
                            aria-hidden="true"
                            className="size-5 shrink-0 text-fg-muted transition-transform group-open:rotate-180"
                          />
                        </summary>
                        <div className="border-t border-line px-5 pt-4 pb-5">
                          {course.summary ? (
                            <p className="text-body-sm text-fg-secondary">{course.summary}</p>
                          ) : null}
                          {course.modules.length === 0 ? (
                            <p className="mt-2 text-body-sm text-fg-muted">
                              Las clases de este curso se publicarán próximamente.
                            </p>
                          ) : (
                            <div className="mt-3 flex flex-col gap-4">
                              {course.modules.map((courseModule) => (
                                <div key={courseModule.id}>
                                  <p className="text-label text-fg">{courseModule.title}</p>
                                  <ul className="mt-2 flex flex-col">
                                    {courseModule.lessons.map((lesson, lessonIndex) => {
                                      const Icon = lessonIcons[lesson.type]
                                      const duration = formatDuration(lesson.durationSeconds ?? 0)
                                      return (
                                        <li
                                          key={`${courseModule.id}-${lessonIndex}`}
                                          className="flex items-center gap-3 border-t border-line-subtle py-2.5 text-body-sm first:border-t-0"
                                        >
                                          <Icon
                                            aria-hidden="true"
                                            className="size-4 shrink-0 text-brand-600"
                                          />
                                          <span className="flex-1 text-fg-secondary">
                                            {lesson.title}
                                          </span>
                                          {duration ? (
                                            <span className="text-caption text-fg-muted tabular-nums">
                                              {duration}
                                            </span>
                                          ) : null}
                                        </li>
                                      )
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </details>
                    </li>
                  )
                })}
              </ol>
            )}
          </section>

          {program.teachers.length > 0 ? (
            <section aria-labelledby="docentes-titulo">
              <h2 id="docentes-titulo" className="text-h2-mobile text-fg md:text-h2">
                Quiénes enseñan
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {program.teachers.map((teacher) => (
                  <li key={teacher.slug}>
                    <Link
                      href={`/docentes/${teacher.slug}` as Route}
                      className="flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-line-strong"
                    >
                      <span className="relative size-16 shrink-0 overflow-hidden rounded-full bg-brand-50">
                        {teacher.photoUrl ? (
                          <Image
                            src={teacher.photoUrl}
                            alt=""
                            fill
                            sizes="64px"
                            className="object-cover"
                          />
                        ) : (
                          <span className="flex size-full items-center justify-center font-display text-h3 text-brand-700">
                            {teacher.name.charAt(0)}
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-h4 text-fg">{teacher.name}</span>
                        {teacher.headline ? (
                          <span className="block text-body-sm text-fg-secondary">
                            {teacher.headline}
                          </span>
                        ) : null}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {program.areas.length > 0 ? (
            <section aria-labelledby="areas-titulo">
              <h2 id="areas-titulo" className="text-h3 text-fg">
                Áreas de conocimiento
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {program.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full bg-brand-50 px-3.5 py-1.5 text-body-sm text-brand-700"
                  >
                    {area}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>

        <aside className="lg:col-span-4">
          <div className="flex flex-col gap-5 rounded-3xl border border-line bg-surface p-6 shadow-raised lg:sticky lg:top-24">
            <p className="text-h3 text-fg">Inscribite</p>
            <dl className="flex flex-col divide-y divide-line text-body-sm">
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-fg-muted">Formato</dt>
                <dd className="text-fg">{labels.singular}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-fg-muted">Carga horaria</dt>
                <dd className="text-fg">{hours ?? 'A confirmar'}</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-fg-muted">Modalidad</dt>
                <dd className="text-fg">Online</dd>
              </div>
              <div className="flex justify-between gap-4 py-2.5">
                <dt className="text-fg-muted">Acreditación</dt>
                <dd className="text-fg">Certificado verificable</dd>
              </div>
            </dl>
            <EnrollmentBox programId={program.id} slug={program.slug} />
            <p className="text-caption text-fg-muted">
              ¿Tenés dudas?{' '}
              <Link href="/preguntas-frecuentes" className="text-link hover:text-link-hover">
                Revisá las preguntas frecuentes
              </Link>
            </p>
          </div>
        </aside>
      </Container>
    </article>
  )
}
