import type { Metadata } from 'next'
import { AuthPanel } from '@/modules/auth/components/auth-panel'

export const metadata: Metadata = { title: 'Cuenta desactivada' }

export default function InactiveAccountPage() {
  return (
    <AuthPanel
      title="Tu cuenta está desactivada"
      description="No podés acceder al campus ni a la administración. Si creés que es un error, comunicate con la administración de la academia."
    />
  )
}
