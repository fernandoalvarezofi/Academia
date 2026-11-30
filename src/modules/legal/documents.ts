export type LegalSection = { title: string; paragraphs?: string[]; items?: string[] }

export type LegalDocument = {
  title: string
  summary: string
  updatedAt: string
  sections: LegalSection[]
}

export const legalReviewNotice =
  'Versión preliminar en revisión por la institución. La identificación del responsable del tratamiento y el canal de contacto oficial se publicarán al confirmarse.'

export const privacyPolicy: LegalDocument = {
  title: 'Política de privacidad',
  summary:
    'Cómo la academia trata tus datos personales cuando usás la plataforma, conforme a la Ley 25.326 de Protección de Datos Personales.',
  updatedAt: '2026-11-30',
  sections: [
    {
      title: 'Qué datos tratamos',
      items: [
        'Datos de cuenta: nombre y apellido, correo electrónico, contraseña (guardada de forma cifrada e irreversible) y, si lo activás, tu segundo factor de autenticación.',
        'Datos académicos: solicitudes de inscripción, cursos y programas, avance por lección, intentos y notas de evaluaciones, notas cargadas por los docentes con sus devoluciones, actas de calificaciones y sus correcciones, asistencia a las clases en vivo, certificados y analíticos emitidos e historial académico.',
        'Comunicaciones: los mensajes que intercambiás con el equipo docente dentro de la plataforma.',
        'Datos técnicos mínimos para la seguridad: registros de acciones administrativas y de acceso necesarios para prevenir abusos.',
        'Suscripción a novedades: si te suscribís desde el sitio, tu correo electrónico, la fecha y la versión de esta política que aceptaste. No hace falta tener cuenta.',
      ],
    },
    {
      title: 'Para qué los usamos',
      items: [
        'Crear y administrar tu cuenta y tu acceso al campus.',
        'Gestionar inscripciones, dictar los cursos, corregir evaluaciones y emitir certificados.',
        'Permitir la comunicación con tus docentes y avisarte por correo de novedades de tu cursada.',
        'Proteger la plataforma, auditar acciones sensibles y cumplir obligaciones legales.',
        'Enviarte novedades de la academia y de sus capacitaciones, solo si te suscribiste. Podés pedir la baja en cualquier momento.',
      ],
      paragraphs: ['No vendemos tus datos ni los usamos con fines publicitarios.'],
    },
    {
      title: 'Validación pública de certificados',
      paragraphs: [
        'Cada certificado tiene un código único. Quien conozca ese código puede verificar en la página de validación tu nombre, el curso, la carga horaria y la fecha de emisión. No se muestra ningún otro dato.',
      ],
    },
    {
      title: 'Quién accede a tus datos',
      items: [
        'El equipo administrativo de la academia, con acceso protegido por doble factor de autenticación.',
        'Los docentes de los cursos en los que estás inscripto, solo respecto de esos cursos.',
        'Proveedores que prestan servicios técnicos a la academia y tratan los datos por su cuenta y orden: alojamiento de la base de datos y autenticación (Supabase, con servidores en Brasil), alojamiento de la aplicación (Vercel), transmisión de video (Bunny) y envío de correos (Resend). Algunos procesan datos fuera de Argentina, con medidas de seguridad acordes.',
      ],
    },
    {
      title: 'Cómo los protegemos',
      items: [
        'Cifrado de la información en tránsito y en reposo.',
        'Control de acceso por perfiles validado en el servidor y en la base de datos.',
        'Materiales y videos servidos mediante enlaces firmados y temporales.',
        'Registro inalterable de las acciones administrativas.',
      ],
    },
    {
      title: 'Cookies',
      paragraphs: [
        'Usamos únicamente las cookies necesarias para mantener tu sesión iniciada de forma segura. No usamos cookies de publicidad ni de seguimiento de terceros.',
      ],
    },
    {
      title: 'Cuánto tiempo los conservamos',
      paragraphs: [
        'Conservamos los datos de cuenta mientras la cuenta esté activa. El historial académico y los certificados se conservan para poder acreditar tu formación y validar los certificados emitidos. Los registros de seguridad se conservan el tiempo necesario para la trazabilidad. La suscripción a novedades se conserva hasta que pidas la baja.',
      ],
    },
    {
      title: 'Tus derechos',
      paragraphs: [
        'Podés solicitar el acceso, la rectificación, la actualización y la supresión de tus datos personales. Parte de esta información la podés consultar directamente en tu historial académico dentro del campus.',
        'El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley N° 25.326.',
        'La Agencia de Acceso a la Información Pública, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.',
      ],
    },
    {
      title: 'Cambios en esta política',
      paragraphs: [
        'Si modificamos esta política, publicaremos la nueva versión en esta página con su fecha de actualización y, cuando el cambio sea relevante, te lo informaremos dentro de la plataforma.',
      ],
    },
  ],
}

export const termsOfUse: LegalDocument = {
  title: 'Términos y condiciones de uso',
  summary: 'Las reglas para usar el portal y el campus de la academia.',
  updatedAt: '2026-11-29',
  sections: [
    {
      title: 'Cuenta y acceso',
      items: [
        'La cuenta es personal e intransferible. Sos responsable de mantener tu contraseña en reserva y de la actividad realizada con tu cuenta.',
        'Los perfiles administrativos y docentes deben usar doble factor de autenticación.',
        'La academia puede desactivar cuentas que incumplan estos términos.',
      ],
    },
    {
      title: 'Inscripciones',
      paragraphs: [
        'La inscripción a programas y cursos es por solicitud y la confirma la academia. La plataforma no procesa pagos.',
      ],
    },
    {
      title: 'Integridad académica',
      items: [
        'Las evaluaciones son individuales. No está permitido compartir respuestas ni rendir en nombre de otra persona.',
        'Los certificados acreditan la aprobación del curso por parte de su titular y pueden ser validados públicamente con su código.',
        'La academia puede anular certificados obtenidos de forma fraudulenta.',
      ],
    },
    {
      title: 'Contenidos',
      paragraphs: [
        'Los videos, materiales y evaluaciones son para uso personal y educativo dentro de la plataforma. No está permitido descargarlos por medios no previstos, redistribuirlos ni publicarlos sin autorización.',
      ],
    },
    {
      title: 'Convivencia',
      paragraphs: [
        'La mensajería con el equipo docente es para consultas académicas. No se permiten mensajes ofensivos, publicidad ni contenido ajeno a la cursada. Los mensajes tienen límites de uso para prevenir abusos.',
      ],
    },
    {
      title: 'Disponibilidad',
      paragraphs: [
        'Trabajamos para que la plataforma esté disponible de forma continua, pero puede haber interrupciones por mantenimiento o causas técnicas ajenas.',
      ],
    },
    {
      title: 'Datos personales',
      paragraphs: [
        'El tratamiento de tus datos se rige por la política de privacidad de la academia.',
      ],
    },
    {
      title: 'Cambios en los términos',
      paragraphs: [
        'Podemos actualizar estos términos. La versión vigente es siempre la publicada en esta página.',
      ],
    },
  ],
}
