import type { ReactNode } from 'react'
import { requireRole } from '@/shared/auth/session'
import { WorkspaceShell } from '@/app/_components/workspace-shell'
import { getUnreadThreadIds } from '@/modules/messaging/services'

export default async function CampusLayout({ children }: { children: ReactNode }) {
  const session = await requireRole(['student'], '/campus')
  const unread = await getUnreadThreadIds()

  return (
    <WorkspaceShell
      areaLabel="Campus"
      userName={session.profile.fullName}
      roleLabel="Alumno"
      navigation={[
        { href: '/campus', label: 'Mi panel' },
        { href: '/campus/mensajes', label: 'Mensajes', badge: unread.size },
        { href: '/campus/historial', label: 'Historial' },
        { href: '/campus/certificados', label: 'Mis certificados' },
        { href: '/campus/solicitudes', label: 'Mis solicitudes' },
      ]}
    >
      {children}
    </WorkspaceShell>
  )
}
