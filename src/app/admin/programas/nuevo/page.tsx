import type { Metadata } from 'next'
import { requireRole } from '@/shared/auth/session'
import { ProgramForm } from '@/modules/programs/components/program-form'

export const metadata: Metadata = { title: 'Nuevo programa' }

export default async function NewProgramPage() {
  await requireRole(['admin'], '/admin/programas/nuevo')
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-h1-mobile sm:text-h1">Nuevo programa</h1>
      <ProgramForm />
    </div>
  )
}
