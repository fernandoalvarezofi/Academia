import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { getAcademicRecord } from '@/modules/reports/academic-record'
import { AcademicRecordView } from '@/modules/reports/components/academic-record-view'
import { PrintButton } from '@/modules/certificates/components/print-button'

export const metadata: Metadata = { title: 'Historial académico' }

export default async function AcademicHistoryPage() {
  const session = await requireRole(['student'], '/campus/historial')
  const record = await getAcademicRecord(session.profile.id)

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-h1-mobile sm:text-h1">Historial académico</h1>
          <p className="mt-1 text-body text-fg-secondary">{session.profile.fullName}</p>
        </div>
        <PrintButton />
      </header>
      <AcademicRecordView record={record} />
    </div>
  )
}
