import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listAdminPrograms } from '@/modules/programs/admin'
import { programTypeLabels } from '@/modules/portal/labels'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Programas' }

export default async function AdminProgramsPage() {
  await requireRole(['admin'], '/admin/programas')
  const programs = await listAdminPrograms()

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-overline uppercase text-fg-muted">Administración</p>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Programas</h1>
        </div>
        <Link href="/admin/programas/nuevo" className="inline-flex min-h-10 items-center rounded-full bg-action px-4 text-label text-fg-on-action hover:bg-action-hover">
          Nuevo programa
        </Link>
      </header>
      {programs.length === 0 ? (
        <EmptyState title="Todavía no hay programas" description="Creá el primer programa para que aparezca en la oferta académica cuando lo publiques." />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-left text-body-sm">
            <thead className="border-b border-line text-fg-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal">Título</th>
                <th scope="col" className="px-4 py-3 font-normal">Tipo</th>
                <th scope="col" className="px-4 py-3 font-normal">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {programs.map((program) => (
                <tr key={program.id}>
                  <td className="px-4 py-3">
                    <Link href={`/admin/programas/${program.id}` as Route} className="text-fg hover:text-link">{program.title}</Link>
                  </td>
                  <td className="px-4 py-3 text-fg-secondary">{programTypeLabels[program.type].singular}</td>
                  <td className="px-4 py-3 text-fg-secondary">{program.status === 'published' ? 'Publicado' : 'Borrador'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
