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
      navigation={
        isAdmin
          ? [
              { href: '/admin', label: 'Panel' },
              { href: '/admin/solicitudes', label: 'Solicitudes' },
              { href: '/admin/programas', label: 'Programas' },
              { href: '/admin/cursos', label: 'Cursos' },
              { href: '/admin/usuarios', label: 'Usuarios' },
              { href: '/admin/contenidos', label: 'Contenidos' },
              { href: '/admin/auditoria', label: 'Auditoría' },
            ]
          : [
              { href: '/admin', label: 'Inicio' },
              { href: '/admin/cursos', label: 'Mis cursos' },
            ]
      }
    >
      {children}
    </WorkspaceShell>
  )
}
