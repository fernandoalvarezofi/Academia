import type { Route } from 'next'

export const institution = {
  name: 'Academia de Ciberseguridad',
  description:
    'Academia online de ciberseguridad: cursos y programas con clases grabadas y en vivo, campus del alumno, evaluaciones y certificados verificables.',
} as const

export const hero = {
  overline: 'Formación en ciberseguridad',
  valueProposition: 'Formación técnica, de punta a punta.',
  summary:
    'Cursos y programas con clases grabadas y en vivo, materiales, evaluaciones y certificados verificables, desde la computadora, la tablet o el celular.',
} as const

export const homeSections = {
  platform: { id: 'plataforma', label: 'Plataforma' },
  campus: { id: 'campus', label: 'Campus' },
  classes: { id: 'clases', label: 'Clases' },
  certificates: { id: 'certificados', label: 'Certificados' },
} as const

export const homeNavigation = Object.values(homeSections).map((section) => ({
  label: section.label,
  href: `/#${section.id}` as Route,
}))

export const platformEnvironments = [
  {
    title: 'Sitio público y catálogo',
    description: 'Oferta formativa, cursos, programas, docentes e información institucional.',
  },
  {
    title: 'Campus del alumno',
    description:
      'Clases, materiales, evaluaciones, progreso, certificados y mensajería con docentes.',
  },
  {
    title: 'Administración académica',
    description: 'Usuarios, docentes, cursos, contenidos, evaluaciones y reportes.',
  },
] as const

export const practicalEnvironment = {
  title: 'Entorno práctico',
  stage: 'Etapa posterior',
  description:
    'Desafíos y laboratorios aislados, con infraestructura propia, en una etapa posterior.',
} as const

export const campusFeatures = [
  {
    label: 'Progreso',
    title: 'Retomá donde dejaste',
    description: 'Avance por lección y por curso, y acceso directo a la siguiente clase.',
  },
  {
    label: 'Materiales',
    title: 'Todo en cada clase',
    description: 'PDF, documentos, presentaciones e imágenes junto al video.',
  },
  {
    label: 'Evaluaciones',
    title: 'Corrección automática',
    description: 'Cuestionarios con intentos, tiempo límite y nota mínima.',
  },
  {
    label: 'Consultas',
    title: 'Hablá con tus docentes',
    description: 'Mensajes privados desde cada curso o lección, con aviso por correo.',
  },
] as const

export const classFeatures = [
  'Videos con calidad adaptable a tu conexión.',
  'Protegidos: se ven solo dentro del campus.',
  'Clases en vivo por Zoom o Meet, con el enlace en tu curso.',
  'La grabación queda publicada como lección.',
] as const

export const certificateFeatures = [
  'Emisión automática al aprobar el curso.',
  'Código único en cada certificado.',
  'Página pública de validación.',
] as const
