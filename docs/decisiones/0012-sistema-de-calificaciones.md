# 0012 — Sistema de calificaciones, actas, asistencia, correlatividades y analítico

## Contexto

La propuesta incluye cuestionarios con corrección automática y nota mínima (§Evaluaciones), pero no una nota final por curso. El historial académico completo y el control de asistencia figuran solo como opcionales. El 29/11/2026 el usuario pidió un sistema de notas "tipo Guaraní, como el de las universidades, pero mejorado". Además decidió:

- Cada curso define su escala.
- El profesor elige qué componentes usa (nota final con pesos, actas, analítico, correlatividades y asistencia).
- El profesor puede pedir la corrección de un acta cerrada, pero la tiene que aprobar una autoridad.

Es una ampliación de alcance aprobada por el usuario. Amplía lo que el ADR 0011 dejaba fuera de alcance: la asistencia.

## Decisión

- **Esquema por curso (`course_grading`):**
  - Escala mínima y máxima, nota de aprobación, decimales y asistencia mínima opcional.
  - Un curso sin esquema sigue funcionando como antes: el certificado se emite al aprobar los cuestionarios o completar las lecciones.
- **Instancias de evaluación (`grade_components`):**
  - Hay tres tipos:
    - Cuestionario del curso: toma el mejor puntaje.
    - Nota cargada por el docente: parcial, trabajo práctico o coloquio, con devolución.
    - Asistencia a las clases en vivo.
  - Cada instancia tiene un peso y puede marcarse como obligatoria.
  - La nota final es el promedio ponderado por los pesos, que no tienen que sumar 100.
- **Valores internos en porcentaje:**
  - Las notas se guardan de 0 a 100 y se convierten a la escala del curso al mostrarlas, con `private.to_scale`. Así, cambiar la escala no corrompe las notas ya cargadas.
  - Las actas cerradas guardan su propia copia de la escala.
- **Cálculo en la base:** `private.grade_lines` es la única fuente del cálculo. La usan la planilla del docente (`get_gradebook`), la libreta del alumno (`get_my_course_grades`) y el cierre de actas. La aplicación no recalcula notas.
- **Condición del alumno:**
  - Ausente: sin ninguna nota.
  - Desaprobado: no alcanza la asistencia mínima, no aprueba una instancia obligatoria o no llega a la nota de aprobación.
  - Aprobado: en cualquier otro caso.
- **Visibilidad para el alumno:**
  - Cada nota cargada por el docente se ve cuando el docente publica esa instancia.
  - La nota final se muestra como provisoria, calculada solo con lo publicado.
  - Pasa a definitiva cuando se cierra el acta.
- **Actas (`grade_records` y `grade_record_lines`):**
  - El docente asignado, con doble factor, cierra el acta: numerada por curso, con una copia de la escala y del detalle de cada alumno.
  - Los alumnos ya aprobados en un acta anterior no vuelven a entrar. Los desaprobados y ausentes entran en la siguiente, que funciona como recuperatorio.
  - Al cerrar el acta se emite el certificado a los aprobados.
  - Las actas no se editan directamente.
- **Correcciones (`grade_corrections`):**
  - El docente (o un administrador) pide el cambio con un motivo obligatorio.
  - Solo un administrador con doble factor lo aprueba o lo rechaza, y nunca el mismo que lo pidió.
  - Todo queda en `audit_log`.
  - No se aprueba una corrección que quite la aprobación a un alumno que ya tiene certificado, porque la anulación de certificados no está implementada.
- **Asistencia (`lesson_attendance`):**
  - El alumno queda presente al entrar al aula, entre 15 minutos antes y 3 horas después del horario de la clase.
  - El docente confirma o corrige (presente, ausente o justificado), y su registro prevalece sobre el automático.
  - El porcentaje se calcula sobre las clases en vivo publicadas que ya empezaron. Las justificadas cuentan como asistidas.
- **Correlatividades (`course_prerequisites`):**
  - Las carga un administrador. Un curso es correlativo aprobado cuando el alumno tiene su certificado. Un disparador impide los ciclos.
  - `private.is_enrolled` exige las correlativas aprobadas. Así el bloqueo alcanza a todas las políticas y funciones que ya dependen de la inscripción: lecciones, materiales, cuestionarios, Storage, progreso y mensajería.
  - `request_enrollment` rechaza la solicitud de un curso suelto si faltan correlativas. La inscripción a un programa inscribe a todos sus cursos, y cada uno se habilita a medida que se aprueban sus correlativas.
- **Analítico (`transcripts`):**
  - El alumno emite su analítico: guarda los cursos aprobados con nota, escala, acta y horas, con un código `AN-XXXX-XXXX-XXXX-XXXX` y validación pública (`validate_transcript`), como los certificados.
  - Si nada cambió desde el último analítico, se devuelve el mismo código.
- **Seguridad:**
  - RLS en las nueve tablas nuevas.
  - Las escrituras de notas, asistencia, actas, correcciones y analíticos pasan solo por funciones `security definer` con controles de rol.
  - Configurar el esquema y las instancias requiere `can_manage_course`: docente asignado o administrador, con doble factor.

## Alternativas consideradas

- **Calcular las notas en TypeScript:** se probaría más fácil sin base local, pero el cierre de actas tendría que confiar en valores enviados desde la aplicación. Se descartó para que la nota del acta no dependa del cliente.
- **Guardar las notas en la escala del curso:** no permitiría cambiar la escala sin reescribir las notas.
- **Mesas de examen e inscripción a exámenes como en Guaraní:** no encajan en una academia con cursos de cursada continua. El cierre de actas sucesivas cubre los recuperatorios.

## Consecuencias

- **Cambio de comportamiento:** en los cursos con correlativas, un alumno inscripto no ve el contenido hasta aprobarlas. Afecta a todas las políticas que usan `is_enrolled`.
- **Certificados:** en los cursos con esquema de notas, el certificado ya no sale automáticamente al aprobar los cuestionarios, sino al cerrar el acta.
- **Requiere una segunda autoridad:** si hay un solo administrador, no puede aprobar sus propias correcciones. Hace falta otro administrador.
- **Rendimiento:** la planilla calcula la nota de todos los inscriptos en cada consulta. Es suficiente para cursos de cientos de alumnos; si crece, se puede materializar.
- **Pendiente:** la anulación de certificados y los avisos por correo de notas publicadas y actas cerradas.
