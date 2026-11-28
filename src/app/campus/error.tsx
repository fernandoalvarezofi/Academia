'use client'

import { WorkspaceError } from '@/app/_components/workspace-error'

export default function AreaError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <WorkspaceError reset={reset} />
}
