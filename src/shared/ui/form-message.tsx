type FormMessageProps = {
  status: 'idle' | 'error' | 'success'
  message?: string
}

const toneClasses = {
  error: 'bg-status-danger-bg text-status-danger-fg',
  success: 'bg-status-success-bg text-status-success-fg',
} as const

export function FormMessage({ status, message }: FormMessageProps) {
  if (status === 'idle' || !message) return null

  return (
    <p
      role={status === 'error' ? 'alert' : 'status'}
      className={`rounded-md px-3 py-2.5 text-body-sm ${toneClasses[status]}`}
    >
      {message}
    </p>
  )
}
