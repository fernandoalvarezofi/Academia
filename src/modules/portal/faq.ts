export type FaqGroup = { title: string; items: { question: string; answer: string }[] }

export const faqGroups: FaqGroup[] = [
  {
    title: 'Inscripción',
    items: [
      {
        question: '¿Cómo me inscribo a un programa?',
        answer:
          'Creá tu cuenta, entrá a la ficha del programa y enviá la solicitud de inscripción. La academia la revisa y, cuando la confirma, el programa aparece en tu campus.',
      },
      {
        question: '¿Se paga dentro de la plataforma?',
        answer:
          'No. La plataforma no procesa pagos; cualquier consulta sobre aranceles se resuelve directamente con la academia.',
      },
      {
        question: '¿Dónde veo el estado de mi solicitud?',
        answer:
          'En la sección «Mis solicitudes» del campus. Si la academia la rechaza, vas a ver el motivo.',
      },
    ],
  },
  {
    title: 'Cursada',
    items: [
      {
        question: '¿Cómo son las clases?',
        answer:
          'Cada curso se organiza en módulos y lecciones con clases grabadas y materiales descargables. Cuando hay clases en vivo, el enlace a la videoconferencia aparece dentro del curso.',
      },
      {
        question: '¿Puedo avanzar a mi ritmo?',
        answer:
          'Sí. El campus guarda tu avance lección por lección y te deja retomar desde donde quedaste.',
      },
      {
        question: '¿Cómo consulto a un docente?',
        answer:
          'Desde el curso o la lección podés enviar una consulta privada. El docente responde desde su panel y te llega un aviso por correo.',
      },
      {
        question: '¿Cómo son las evaluaciones?',
        answer:
          'Son cuestionarios de opción múltiple y de verdadero o falso con corrección automática. Cada evaluación indica la cantidad de intentos, el tiempo límite, si lo tiene, y la nota mínima para aprobar.',
      },
    ],
  },
  {
    title: 'Certificados',
    items: [
      {
        question: '¿Cuándo recibo mi certificado?',
        answer:
          'Se emite al aprobar el curso y queda disponible en la sección «Mis certificados» de tu campus.',
      },
      {
        question: '¿Cómo se valida un certificado?',
        answer:
          'Cada certificado tiene un código único. Cualquier persona puede ingresarlo en «Validar un certificado» para comprobar que lo emitió la academia.',
      },
    ],
  },
  {
    title: 'Cuenta y seguridad',
    items: [
      {
        question: 'Olvidé mi contraseña, ¿qué hago?',
        answer:
          'En la pantalla de ingreso elegí «Olvidé mi contraseña». Te enviamos un enlace de un solo uso para crear una nueva.',
      },
      {
        question: '¿Qué hacen con mis datos personales?',
        answer:
          'Los usamos solo para gestionar tu formación. Todo el detalle está en la política de privacidad.',
      },
    ],
  },
]
