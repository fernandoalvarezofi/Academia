import { NotFoundMessage } from '@/shared/ui/not-found-message'

export default function AdminNotFound() {
  return <NotFoundMessage backHref="/admin" backLabel="Volver a la administración" />
}
