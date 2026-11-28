import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { createSupabaseServerClient } from '@/shared/supabase/server'
import { getAcademicRecord } from '@/modules/reports/academic-record'
import { AcademicRecordView } from '@/modules/reports/components/academic-record-view'
import { PrintButton } from '@/modules/certificates/components/print-button'

export const metadata: Metadata = { title: 'Ficha del usuario' }

const roleLabels = { admin: 'Administrador', teacher: 'Docente', student: 'Alumno' } as const
const dateFormat = new Intl.DateTimeFormat('es-AR', { dateStyle: 'long' })

type Props = { params: Promise<{ id: string }> }

export default async function AdminUserDetailPage({ params }: Props) {
  const { id } = await params
  await requireRole(['admin'], `/admin/usuarios/${id}`)
  if (!z.uuid().safeParse(id).success) notFound()

  const supabase = await createSupabaseServerClient()
  const { data: profile } = await supabase
    .from('profiles')
    .select('full_name, email, role, is_active, created_at')
    .eq('id', id)
    .maybeSingle()
  if (!profile) notFound()
  const record = profile.role === 'student' ? await getAcademicRecord(id) : null

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <Link href="/admin/usuarios" className="text-body-sm text-link hover:text-link-hover print:hidden">← Usuarios</Link>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">{profile.full_name}</h1>
          <p className="mt-1 text-body-sm text-fg-secondary">
            {profile.email} · {roleLabels[profile.role]} · {profile.is_active ? 'Activo' : 'Desactivado'} · alta el{' '}
            {dateFormat.format(new Date(profile.created_at))}
          </p>
        </div>
        {record ? <PrintButton /> : null}
      </header>
      {record ? (
        <>
          <h2 className="text-h3">Historial académico</h2>
          <AcademicRecordView record={record} />
        </>
      ) : (
        <p className="text-body text-fg-secondary">
          El historial académico corresponde a usuarios con rol de alumno. Los cursos de un docente se gestionan desde Cursos.
        </p>
      )}
    </div>
  )
}
