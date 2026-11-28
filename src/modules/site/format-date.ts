const dateFormat = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'America/Argentina/Buenos_Aires',
})

export function formatDate(isoDate: string) {
  return dateFormat.format(new Date(isoDate))
}
