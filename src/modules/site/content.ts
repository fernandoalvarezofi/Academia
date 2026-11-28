// Contenido provisional relevado del sitio público de la institución
// (docs/plan-de-desarrollo/relevamiento-cliclex.md), pendiente de confirmación institucional (DP-23).

export const institution = {
  siteName: 'Laboratorio Cliclex',
  legalName: 'Laboratorio Cliclex ONG',
  shortName: 'Cliclex',
  description:
    'Cliclex - Laboratorio de Lucha contra el Ciberdelito y Fortalecimiento de las Nuevas Tecnologías',
  mission:
    'Organización no gubernamental dedicada a la protección digital mediante investigaciones, capacitaciones y proyectos.',
  email: 'info@laboratoriocliclex.org',
  phones: [
    { label: '221 598 3331', uri: 'tel:+542215983331' },
    { label: '221 621 6549', uri: 'tel:+542216216549' },
  ],
} as const

export const heroTitle = {
  lead: 'Lucha contra el ',
  highlight: 'ciberdelito',
  trail: ' y fortalecimiento de las nuevas tecnologías',
} as const

export const actionAxes = [
  'Ciberacoso',
  'Delitos informáticos y cibercrimen',
  'Cripto-activos y evidencia digital',
  'Inteligencia artificial y sociedad digital',
  'Protección de datos personales',
  'Proyectos TIC',
] as const
