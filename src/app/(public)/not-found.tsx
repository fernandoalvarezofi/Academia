import { Container } from '@/shared/ui/container'
import { NotFoundMessage } from '@/shared/ui/not-found-message'

export default function PublicNotFound() {
  return (
    <Container>
      <NotFoundMessage backHref="/" backLabel="Volver al inicio" />
    </Container>
  )
}
