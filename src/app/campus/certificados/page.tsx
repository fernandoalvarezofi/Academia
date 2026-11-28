import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listStudentCertificates } from '@/modules/certificates/services'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Mis certificados' }

const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

export default async function StudentCertificatesPage() {
  const session = await requireRole(['student'], '/campus/certificados')
  const certificates = await listStudentCertificates(session.profile.id)

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-h1-mobile sm:text-h1">Mis certificados</h1>
        <p className="mt-1 text-body text-fg-secondary">
          Cada certificado tiene un código único que cualquier persona puede verificar en la página pública de validación.
        </p>
      </header>
      {certificates.length === 0 ? (
        <EmptyState
          title="Todavía no tenés certificados"
          description="Se emiten automáticamente cuando aprobás todas las evaluaciones de un curso, o completás todas sus lecciones si no tiene evaluaciones."
        />
      ) : (
        <ul className="grid gap-4 md:grid-cols-2">
          {certificates.map((certificate) => (
            <li key={certificate.code} className="flex flex-col gap-3 rounded-lg border border-line bg-surface p-5">
              <div>
                <p className="text-h4 text-fg">{certificate.course_title}</p>
                <p className="mt-1 text-body-sm text-fg-secondary">
                  Emitido el {dateFormat.format(new Date(certificate.issued_at))}
                  {certificate.course_hours ? ` · ${certificate.course_hours} horas` : ''}
                </p>
              </div>
              <p className="font-mono text-label text-fg-muted">{certificate.code}</p>
              <Link
                href={`/certificados/${certificate.code}` as Route}
                className="text-label text-link hover:text-link-hover"
              >
                Ver e imprimir certificado →
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
