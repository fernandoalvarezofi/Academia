import type { Route } from 'next'

export type NavigationItem = {
  label: string
  href: Route
}

export type NavigationColumn = {
  title: string
  items: NavigationItem[]
}

export type MenuLink = NavigationItem & { description: string }

export type MenuGroup = {
  id: string
  label: string
  overline: string
  summary: string
  links: MenuLink[]
}

export const menuGroups: MenuGroup[] = [
  {
    id: 'programas',
    label: 'Programas',
    overline: 'Programas',
    summary: 'Diplomaturas, especializaciones, cursos y seminarios con certificado verificable.',
    links: [
      {
        label: 'Todos los programas',
        href: '/programas',
        description: 'La oferta completa con inscripción abierta.',
      },
      {
        label: 'Diplomaturas',
        href: '/programas?tipo=diplomaturas' as Route,
        description: 'Formación integral de mayor duración.',
      },
      {
        label: 'Especializaciones',
        href: '/programas?tipo=especializaciones' as Route,
        description: 'Profundizá en un área de la ciberseguridad.',
      },
      {
        label: 'Cursos',
        href: '/programas?tipo=cursos' as Route,
        description: 'Contenidos puntuales para actualizarte.',
      },
      {
        label: 'Seminarios',
        href: '/programas?tipo=seminarios' as Route,
        description: 'Encuentros breves con especialistas.',
      },
      {
        label: 'Cómo inscribirme',
        href: '/inscripciones',
        description: 'Los pasos para empezar a cursar.',
      },
      {
        label: 'Preguntas frecuentes',
        href: '/preguntas-frecuentes',
        description: 'Inscripción, cursada y certificados.',
      },
    ],
  },
  {
    id: 'institucion',
    label: 'Institución',
    overline: 'Institución',
    summary: 'Quiénes enseñan, quiénes conducen la academia y con quién trabajamos.',
    links: [
      {
        label: 'Cuerpo docente',
        href: '/docentes',
        description: 'Especialistas a cargo de cada programa.',
      },
      {
        label: 'Autoridades académicas',
        href: '/autoridades',
        description: 'La conducción de la academia.',
      },
      {
        label: 'Convenios y certificaciones',
        href: '/convenios-y-certificaciones',
        description: 'Acuerdos institucionales vigentes.',
      },
      {
        label: 'Validar un certificado',
        href: '/certificados',
        description: 'Comprobá un certificado con su código.',
      },
      {
        label: 'Contacto',
        href: '/contacto',
        description: 'Correo, teléfonos e Instagram.',
      },
    ],
  },
  {
    id: 'novedades',
    label: 'Novedades',
    overline: 'Novedades',
    summary: 'Lo último de la academia: noticias, investigaciones y actividades.',
    links: [
      {
        label: 'Noticias',
        href: '/noticias',
        description: 'Anuncios, convocatorias y actividades.',
      },
      {
        label: 'Investigaciones',
        href: '/investigaciones',
        description: 'Trabajos y publicaciones del equipo.',
      },
    ],
  },
]

export const enrollmentLink: NavigationItem = { label: 'Inscripciones', href: '/inscripciones' }

export const signInLink: NavigationItem = { label: 'Ingresar', href: '/ingresar' }

export const footerColumns: NavigationColumn[] = [
  {
    title: 'Formación',
    items: [
      { label: 'Programas académicos', href: '/programas' },
      { label: 'Diplomaturas', href: '/programas?tipo=diplomaturas' as Route },
      { label: 'Especializaciones', href: '/programas?tipo=especializaciones' as Route },
      { label: 'Cursos y seminarios', href: '/programas?tipo=cursos' as Route },
      enrollmentLink,
      { label: 'Preguntas frecuentes', href: '/preguntas-frecuentes' },
    ],
  },
  {
    title: 'Institución',
    items: [
      { label: 'Cuerpo docente', href: '/docentes' },
      { label: 'Autoridades académicas', href: '/autoridades' },
      { label: 'Convenios y certificaciones', href: '/convenios-y-certificaciones' },
      { label: 'Validar un certificado', href: '/certificados' },
      { label: 'Contacto', href: '/contacto' },
    ],
  },
  {
    title: 'Novedades',
    items: [
      { label: 'Noticias', href: '/noticias' },
      { label: 'Investigaciones', href: '/investigaciones' },
      signInLink,
    ],
  },
]
