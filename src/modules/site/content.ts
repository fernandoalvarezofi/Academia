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

export const campusBenefitRows = [
  {
    viewName: 'Inicio del campus',
    preview: 'campusHome',
    previewLabel:
      'Vista simplificada del inicio del campus con datos de demostración: curso para retomar con su avance, mensaje de un docente y lista de cursos.',
    lead: 'Un campus que recuerda tu avance.',
    detail:
      'Progreso por lección y por curso, la siguiente clase a un clic y mensajes privados con tus docentes, con aviso por correo.',
    benefits: [
      { tag: 'Progreso', title: 'Retomá donde dejaste', icon: 'progress' },
      { tag: 'Cercano', title: 'Consultá a tus docentes', icon: 'messages' },
    ],
  },
  {
    viewName: 'Lección',
    preview: 'lesson',
    previewLabel:
      'Vista simplificada de una lección con datos de demostración: video, materiales descargables y temario con el avance.',
    lead: 'Todo lo de la clase, en una sola pantalla.',
    detail:
      'Videos protegidos con calidad adaptable a tu conexión, clases en vivo por Zoom o Meet con su grabación y los materiales de cada lección.',
    benefits: [
      { tag: 'Adaptable', title: 'Clases grabadas y en vivo', icon: 'video' },
      { tag: 'Completo', title: 'Materiales en cada clase', icon: 'materials' },
    ],
  },
  {
    viewName: 'Evaluación y certificado',
    preview: 'assessment',
    previewLabel:
      'Vista simplificada de un cuestionario con tiempo límite y de un certificado aprobado con su código, con datos de demostración.',
    lead: 'Aprobá y certificá sin trámites.',
    detail:
      'Cuestionarios con corrección automática, intentos, tiempo límite y nota mínima. Al aprobar, un certificado con código único y validación pública.',
    benefits: [
      { tag: 'Interactivo', title: 'Evaluá lo que aprendiste', icon: 'quiz' },
      { tag: 'Verificable', title: 'Certificados verificables', icon: 'certificate' },
    ],
  },
] as const

export type CampusBenefitIcon = (typeof campusBenefitRows)[number]['benefits'][number]['icon']

export const liveClassRows = [
  'El enlace de cada clase en vivo se publica en tu curso.',
  'La grabación queda disponible como lección.',
  'Videos con calidad adaptable, protegidos dentro del campus.',
] as const
