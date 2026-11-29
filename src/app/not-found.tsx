import { Container } from '@/shared/ui/container'
import { NotFoundMessage } from '@/shared/ui/not-found-message'
import PublicLayout from './(public)/layout'

export default function RootNotFound() {
  return (
    <PublicLayout>
      <Container>
        <NotFoundMessage backHref="/" backLabel="Volver al inicio" />
      </Container>
    </PublicLayout>
  )
}
