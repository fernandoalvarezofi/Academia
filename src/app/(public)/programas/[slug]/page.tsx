import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@/shared/ui/container'
import { EnrollmentBox } from '@/modules/enrollments/components/enrollment-box'
import { getPublishedProgram } from '@/modules/portal/services'
import { formatHours, programTypeLabels } from '@/modules/portal/labels'

type Props = { params: Promise<{ slug: string }> }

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

  const paragraphs = (program.description ?? '')
    .split(/\n{2,}/)
    .map((text) => text.trim())
    .filter(Boolean)

  return (
    <article>
      <section className="border-b border-line-subtle">
        <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1fr_20rem]">
          <div>
            <p className="font-mono text-overline text-fg-accent uppercase">
              {programTypeLabels[program.type].singular}
            </p>
            <h1 className="mt-3 text-display-mobile text-fg sm:text-display">{program.title}</h1>
            {program.summary ? (
              <p className="mt-4 max-w-2xl text-body-lg text-fg-secondary">{program.summary}</p>
            ) : null}
          </div>
          <aside className="flex flex-col gap-4 self-start rounded-xl border border-line glass p-6">
            <dl className="flex flex-col gap-3 text-body-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-fg-muted">Carga horaria</dt>
                <dd className="text-fg">{formatHours(program.hours) ?? 'A confirmar'}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-fg-muted">Cursos</dt>
                <dd className="text-fg">{program.courses.length}</dd>
              </div>
            </dl>
            <EnrollmentBox programId={program.id} slug={program.slug} />
          </aside>
        </Container>
      </section>
      <Container className="grid gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_20rem]">
        <div className="flex flex-col gap-10">
          {paragraphs.length > 0 ? (
            <section className="flex flex-col gap-4 text-body-lg text-fg-secondary">
              {paragraphs.map((text, index) => (
                <p key={index}>{text}</p>
              ))}
            </section>
          ) : null}
          <section aria-labelledby="plan-title">
            <h2 id="plan-title" className="text-h2-mobile text-fg sm:text-h2">
              Plan de estudios
            </h2>
            {program.courses.length === 0 ? (
              <p className="mt-4 text-body text-fg-secondary">
                Los cursos de este programa se publicarán próximamente.
              </p>
            ) : (
              <ol className="mt-6 divide-y divide-line border-y border-line">
                {program.courses.map((course, index) => (
                  <li
                    key={course.id}
                    className="grid gap-1 py-5 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-6"
                  >
                    <span className="font-mono text-caption text-fg-muted">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span>
                      <span className="block text-h4 text-fg">{course.title}</span>
                      {course.summary ? (
                        <span className="mt-1 block text-body-sm text-fg-secondary">
                          {course.summary}
                        </span>
                      ) : null}
                    </span>
                    <span className="text-caption text-fg-muted">
                      {formatHours(course.hours) ?? ''}
                    </span>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
        {program.areas.length > 0 ? (
          <aside>
            <h2 className="font-mono text-overline text-fg-muted uppercase">Áreas</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {program.areas.map((area) => (
                <li
                  key={area}
                  className="rounded-full px-3 py-1 text-caption text-fg-secondary ring-1 ring-line ring-inset"
                >
                  {area}
                </li>
              ))}
            </ul>
          </aside>
        ) : null}
      </Container>
    </article>
  )
}
