import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { z } from 'zod'
import { requireRole } from '@/shared/auth/session'
import { getAdminProgram } from '@/modules/programs/admin'
import { ProgramForm } from '@/modules/programs/components/program-form'

export const metadata: Metadata = { title: 'Editar programa' }

type Props = { params: Promise<{ id: string }> }

export default async function EditProgramPage({ params }: Props) {
  const { id } = await params
  await requireRole(['admin'], `/admin/programas/${id}`)
  if (!z.uuid().safeParse(id).success) notFound()
  const program = await getAdminProgram(id)
  if (!program) notFound()

  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1-mobile sm:text-h1">Editar programa</h1>
      <ProgramForm program={program} />
    </div>
  )
}
