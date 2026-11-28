import type { ReactNode } from 'react'
import { requireRole } from '@/shared/auth/session'
import { WorkspaceShell } from '@/app/_components/workspace-shell'

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireRole(['admin', 'teacher'], '/admin')
  const isAdmin = session.profile.role === 'admin'

  return (
    <WorkspaceShell
      areaLabel="Administración académica"
      userName={session.profile.fullName}
      roleLabel={isAdmin ? 'Administrador' : 'Docente'}
      navigation={[{ href: '/admin', label: 'Panel' }]}
    >
      {children}
    </WorkspaceShell>
  )
}
