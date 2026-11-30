import type { Metadata, Route } from 'next'
import Link from 'next/link'
import { requireRole } from '@/shared/auth/session'
import { getAcademicRecord } from '@/modules/reports/academic-record'
import { AcademicRecordView } from '@/modules/reports/components/academic-record-view'
import { PrintButton } from '@/modules/certificates/components/print-button'
import { getMyCourseGrades, listMyTranscripts } from '@/modules/grading/services'
import { issueTranscriptAction } from '@/modules/grading/actions'
import { StudentGrades } from '@/modules/grading/components/student-grades'
import { ActionForm } from '@/modules/grading/components/action-form'

export const metadata: Metadata = { title: 'Historial académico' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'medium' })

export default async function AcademicHistoryPage() {
  const session = await requireRole(['student'], '/campus/historial')
  const [record, grades, transcripts] = await Promise.all([
    getAcademicRecord(session.profile.id),
    getMyCourseGrades(),
    listMyTranscripts(session.profile.id),
  ])
  const hasClosedGrades = grades.some((course) => course.finalCondition === 'approved')

  return (
    <div className="flex flex-col gap-10">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1-mobile sm:text-h1">Historial académico</h1>
          <p className="mt-1 text-body text-fg-secondary">{session.profile.fullName}</p>
        </div>
        <PrintButton />
      </header>

      <section aria-labelledby="libreta" className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="libreta" className="text-h3">
              Libreta de calificaciones
            </h2>
            <p className="mt-1 max-w-prose text-body-sm text-fg-secondary">
              Cada nota muestra de qué instancias sale. Las notas provisorias pueden cambiar hasta
              que el docente cierra el acta.
            </p>
          </div>
          {hasClosedGrades ? (
            <div className="print:hidden">
              <ActionForm
                action={issueTranscriptAction}
                submitLabel="Emitir certificado analítico"
                pendingLabel="Emitiendo…"
                tone="primary"
              />
            </div>
          ) : null}
        </div>
        <StudentGrades courses={grades} />
        {transcripts.length > 0 ? (
          <p className="text-body-sm text-fg-secondary print:hidden">
            Analíticos emitidos:{' '}
            {transcripts.map((transcript, index) => (
              <span key={transcript.code}>
                {index > 0 ? ' · ' : ''}
                <Link
                  href={`/analiticos/${transcript.code}` as Route}
                  className="font-mono text-link hover:text-link-hover"
                >
                  {transcript.code}
                </Link>{' '}
                ({dateFormat.format(new Date(transcript.issued_at))})
              </span>
            ))}
          </p>
        ) : null}
      </section>

      <section aria-labelledby="trayectoria" className="flex flex-col gap-4">
        <h2 id="trayectoria" className="text-h3">
          Trayectoria
        </h2>
        <AcademicRecordView record={record} />
      </section>
    </div>
  )
}
