import type { Metadata } from 'next'
import Link from 'next/link'
import type { Route } from 'next'
import { requireRole } from '@/shared/auth/session'
import { listUsers } from '@/modules/users/admin'
import { setUserActiveAction, setUserRoleAction } from '@/modules/users/actions'
import { EmptyState } from '@/shared/ui/empty-state'

export const metadata: Metadata = { title: 'Usuarios' }

const roleLabels = { admin: 'Administrador', teacher: 'Docente', student: 'Alumno' } as const

type Props = { searchParams: Promise<{ q?: string }> }

export default async function AdminUsersPage({ searchParams }: Props) {
  const session = await requireRole(['admin'], '/admin/usuarios')
  const { q } = await searchParams
  const users = await listUsers(q)

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-overline uppercase text-fg-muted">Administración</p>
          <h1 className="mt-2 text-h1-mobile sm:text-h1">Usuarios</h1>
        </div>
        <form className="flex gap-2" role="search">
          <label htmlFor="user-search" className="sr-only">Buscar por nombre o correo</label>
          <input id="user-search" name="q" defaultValue={q} placeholder="Buscar por nombre o correo" className="min-h-10 rounded-md border border-line-control bg-surface px-3 text-body-sm" />
          <button type="submit" className="min-h-10 rounded-full px-4 text-label ring-1 ring-line ring-inset hover:bg-raised">Buscar</button>
        </form>
      </header>
      {users.length === 0 ? (
        <EmptyState title="No hay usuarios para mostrar" description="Probá con otra búsqueda." />
      ) : (
        <div className="overflow-x-auto rounded-lg border border-line bg-surface">
          <table className="w-full text-left text-body-sm">
            <thead className="border-b border-line text-fg-muted">
              <tr>
                <th scope="col" className="px-4 py-3 font-normal">Nombre</th>
                <th scope="col" className="px-4 py-3 font-normal">Rol</th>
                <th scope="col" className="px-4 py-3 font-normal">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {users.map((user) => {
                const isSelf = user.id === session.profile.id
                return (
                  <tr key={user.id}>
                    <td className="px-4 py-3">
                      <Link href={`/admin/usuarios/${user.id}` as Route} className="text-fg hover:text-link">
                        {user.full_name}
                      </Link>
                      <p className="text-caption text-fg-muted">{user.email}</p>
                    </td>
                    <td className="px-4 py-3">
                      {isSelf ? (
                        <span className="text-fg-secondary">{roleLabels[user.role]}</span>
                      ) : (
                        <form action={setUserRoleAction} className="flex gap-2">
                          <input type="hidden" name="userId" value={user.id} />
                          <label htmlFor={`role-${user.id}`} className="sr-only">Rol de {user.full_name}</label>
                          <select id={`role-${user.id}`} name="role" defaultValue={user.role} className="min-h-9 rounded-md border border-line-control bg-surface px-2">
                            <option value="student">Alumno</option>
                            <option value="teacher">Docente</option>
                            <option value="admin">Administrador</option>
                          </select>
                          <button type="submit" className="text-link hover:text-link-hover">Guardar</button>
                        </form>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isSelf ? (
                        <span className="text-fg-secondary">Activo (tu cuenta)</span>
                      ) : (
                        <form action={setUserActiveAction} className="flex items-center gap-3">
                          <input type="hidden" name="userId" value={user.id} />
                          <input type="hidden" name="active" value={user.is_active ? 'false' : 'true'} />
                          <span className={user.is_active ? 'text-status-success-fg' : 'text-fg-muted'}>{user.is_active ? 'Activo' : 'Desactivado'}</span>
                          <button type="submit" className="text-link hover:text-link-hover">{user.is_active ? 'Desactivar' : 'Activar'}</button>
                        </form>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
