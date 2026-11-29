export const institution = {
  name: 'Academia de Ciberseguridad',
  description:
    'Academia online de ciberseguridad: diplomaturas, especializaciones, cursos y seminarios con clases grabadas y en vivo, evaluaciones y certificados verificables.',
} as const

export const homeSectionIds = {
  openPrograms: 'inscripciones-abiertas',
  campus: 'campus',
  offer: 'oferta',
  live: 'en-vivo',
  news: 'novedades',
  enrollment: 'inscripciones',
} as const

export type HomeSectionId = (typeof homeSectionIds)[keyof typeof homeSectionIds]
