'use client'

import { WorkspaceError } from '@/app/_components/workspace-error'
import { Container } from '@/shared/ui/container'

export default function PublicError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <Container className="py-16 sm:py-24">
      <WorkspaceError reset={reset} />
    </Container>
  )
}
