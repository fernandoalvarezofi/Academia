import type { Metadata } from 'next'
import Link from 'next/link'
import { Container } from '@/shared/ui/container'
import { ACADEMY_TIME_ZONE } from '@/shared/time/academy-time'
import { validateTranscript } from '@/modules/grading/services'
import { formatGrade } from '@/modules/grading/format'
import { PrintButton } from '@/modules/certificates/components/print-button'

export const metadata: Metadata = {
  title: 'Certificado analítico',
  robots: { index: false, follow: false },
}

const dateFormat = new Intl.DateTimeFormat('es-AR', {
  dateStyle: 'long',
  timeZone: ACADEMY_TIME_ZONE,
})

type Props = { params: Promise<{ codigo: string }> }

export default async function TranscriptPage({ params }: Props) {
  const { codigo } = await params
  const transcript = await validateTranscript(decodeURIComponent(codigo))

  if (!transcript) {
    return (
      <Container className="flex flex-col items-center gap-4 py-20 text-center">
        <p className="font-mono text-overline text-status-danger-fg uppercase">Sin coincidencias</p>
        <h1 className="text-h1-mobile text-fg sm:text-h1">
          No encontramos un analítico con ese código
        </h1>
        <p className="max-w-prose text-body text-fg-secondary">
          Revisá que el código esté completo, con el formato AN-XXXX-XXXX-XXXX-XXXX. Si el problema
          persiste, comunicate con la academia.
        </p>
        <Link href="/certificados" className="text-label text-link hover:text-link-hover">
          Validar un certificado
        </Link>
      </Container>
    )
  }

  const { courses, hours } = transcript.content

  return (
    <Container className="flex flex-col items-center gap-8 py-12 sm:py-16 print:py-0">
      <p className="inline-flex items-center gap-2 rounded-full bg-status-success-bg px-4 py-1.5 text-label text-status-success-fg print:hidden">
        <span aria-hidden="true">✓</span> Analítico válido emitido por la academia
      </p>

      <article
        aria-label="Certificado analítico"
        className="w-full max-w-3xl rounded-2xl border border-line bg-raised px-6 py-10 sm:px-12 print:rounded-none print:border-2 print:border-black print:bg-white print:text-black"
      >
        <p className="font-mono text-overline tracking-widest text-fg-accent uppercase print:text-black">
          Academia de Ciberseguridad
        </p>
        <h1 className="mt-4 text-h2 text-fg print:text-black">Certificado analítico</h1>
        <p className="mt-6 text-body text-fg-secondary print:text-black">
          Se certifica que{' '}
          <strong className="text-fg print:text-black">{transcript.student_name}</strong> aprobó los
          siguientes cursos, según las actas de calificaciones de la academia:
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[32rem] text-left text-body-sm">
            <thead className="border-b border-line text-caption text-fg-muted print:text-black">
              <tr>
                <th scope="col" className="py-2 font-normal">
                  Curso
                </th>
                <th scope="col" className="py-2 font-normal">
                  Acta
                </th>
                <th scope="col" className="py-2 text-right font-normal">
                  Horas
                </th>
                <th scope="col" className="py-2 text-right font-normal">
                  Nota
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {courses.map((course) => (
                <tr key={`${course.course_title}-${course.record_number}`}>
                  <td className="py-2 text-fg print:text-black">{course.course_title}</td>
                  <td className="py-2 text-fg-secondary print:text-black">
                    N.º {course.record_number} · {dateFormat.format(new Date(course.closed_at))}
                  </td>
                  <td className="py-2 text-right text-fg-secondary print:text-black">
                    {course.hours ?? '—'}
                  </td>
                  <td className="py-2 text-right text-fg print:text-black">
                    {formatGrade(course.final_grade, Number.isInteger(course.final_grade) ? 0 : 2)}{' '}
                    / {formatGrade(course.scale_max)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="border-t border-line text-fg print:text-black">
              <tr>
                <td className="py-2" colSpan={2}>
                  {courses.length} {courses.length === 1 ? 'curso aprobado' : 'cursos aprobados'}
                </td>
                <td className="py-2 text-right">{hours} h</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-5 text-body-sm text-fg-secondary sm:flex-row print:text-black">
          <span>Emitido el {dateFormat.format(new Date(transcript.issued_at))}</span>
          <span className="font-mono">Código {transcript.code}</span>
        </div>
      </article>

      <div className="flex flex-col items-center gap-3 print:hidden">
        <PrintButton />
        <p className="max-w-prose text-center text-body-sm text-fg-muted">
          Cualquier persona puede verificar este analítico abriendo esta misma dirección con su
          código.
        </p>
      </div>
    </Container>
  )
}
