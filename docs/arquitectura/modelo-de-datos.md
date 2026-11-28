# Modelo de datos conceptual — Fase 1

Estado: **Propuesta**. Conceptual: no es SQL de migración. El diseño físico, las migraciones y las políticas RLS concretas los redacta `backend-security` a partir de este documento.

Referencias: Propuesta §04, §07, §09; `arquitectura.md`; ADR 0003, 0006 y 0009 (ampliación de Fase 1 del 28/11/2026: programas, inscripción por solicitud, registro público, contenido institucional e historial académico).

## Convenciones

- Tablas y columnas en inglés, `snake_case`, plural para tablas.
- Clave primaria `id uuid` generada en la base, salvo tablas de relación (clave compuesta) y `audit_log` (`bigint` identidad).
- `created_at` y `updated_at` (`timestamptz`, UTC) en las entidades editables; `updated_at` mantenido por trigger.
- Toda clave foránea tiene índice (`CLAUDE.md` §5).
- Enums de PostgreSQL para valores cerrados que se amplían solo agregando valores (operación no destructiva).
- Las restricciones de negocio críticas viven en la base (`unique`, `check`, FK, funciones transaccionales), no solo en la aplicación.

## Diagrama de relaciones

```
auth.users 1─1 profiles 1─0..1 teacher_profiles
profiles(teacher) N─M courses           (course_teachers)
courses 1─N course_modules 1─N lessons 1─N lesson_materials
profiles(student) N─M courses           (enrollments)
profiles(student) 1─N lesson_progress N─1 lessons
courses 1─N quizzes 1─N quiz_questions 1─N quiz_options
quizzes 1─N quiz_attempts 1─N attempt_answers
profiles(student) + courses 1─0..1 certificates
conversations 1─N messages ; conversations N─M profiles (conversation_members)
audit_log N─1 profiles (actor)
subject_areas N─M courses               (course_subject_areas)
subject_areas N─M programs              (program_subject_areas)
programs N─M courses                    (program_courses)
profiles(student) N─M programs          (program_enrollments)
profiles(student) 1─N enrollment_requests N─1 (courses | programs)
authorities ; affiliations ; posts      (contenido institucional, sin relación con el dominio académico)
```

## Entidades

### profiles

Un registro por usuario de Supabase Auth.

| Atributo | Notas |
|---|---|
| `id` | PK y FK a `auth.users.id` |
| `email` | Copia de solo lectura sincronizada desde `auth.users` por trigger, para listados de admin |
| `full_name` | Obligatorio; se usa en certificados |
| `role` | Enum `user_role`: `admin`, `teacher`, `student` (ADR 0006). Por defecto `student` |
| `is_active` | Desactivación de alumnos y docentes (Propuesta §04). Un perfil inactivo no accede a ningún entorno |
| `privacy_accepted_at` | Aceptación de la política de privacidad (Ley 25.326, DP-29). Obligatorio en cuentas autorregistradas; nulable en altas por el administrador |
| `signup_source` | Enum `signup_source`: `self_registration`, `admin_invite`. Fijado por el trigger; no editable por el usuario |
| `created_at`, `updated_at` | |

- El perfil se crea por trigger al crear el usuario de Auth, siempre con rol `student`. Solo un `admin` cambia el rol, y el cambio se audita.
- Origen de la cuenta: registro público (ADR 0009) o alta por el administrador. En el registro público, el trigger toma de `raw_user_meta_data` **solo** `full_name` (validado: obligatorio, longitud máxima, texto plano); cualquier otro dato de metadatos, incluido un `role`, se ignora porque lo controla el cliente.
- Un usuario con correo sin confirmar no puede iniciar sesión (confirmación obligatoria en Supabase Auth); su perfil existe pero no accede a ningún entorno.
- `check`: `signup_source = 'self_registration'` exige `privacy_accepted_at` no nulo. El trigger fija la fecha con el reloj del servidor solo si los metadatos del registro traen la aceptación explícita (casilla obligatoria validada también en la acción); sin aceptación, la creación del usuario falla. Las altas por el administrador usan la API de administración y quedan `admin_invite`; el trigger distingue el origen por `raw_app_meta_data` (solo escribible con la clave secreta), nunca por `raw_user_meta_data`; en ausencia del marcador, el origen es `self_registration` y se exige la aceptación (detalle a cargo de `backend-security`). El registro no se habilita en producción sin el texto legal de la institución (DP-15).
- Índices: `role`, `is_active`; búsqueda por `full_name` y `email` para listados paginados.

### subject_areas

Áreas temáticas administrables (ADR 0009). La institución organiza su oferta en ejes de acción (provisional según `docs/plan-de-desarrollo/relevamiento-cliclex.md`: ciberacoso; delitos informáticos y cibercrimen; cripto-activos y evidencia digital; IA y sociedad digital; protección de datos personales; proyectos TIC). Tabla y no enum porque el admin debe poder crearlas, renombrarlas y ordenarlas sin migraciones.

| Atributo | Notas |
|---|---|
| `id`, `slug` | `slug` único; filtro `/cursos?area=[slug]` y ruta `/areas/[slug]` |
| `name` | Obligatorio, único |
| `description` | Texto plano, nulable; se muestra en la home y en la página del área |
| `cover_path`, `cover_alt` | Nulables; bucket público |
| `position_order` | Orden en la home y en los filtros; `unique` diferible |
| `is_public` | Visible en el sitio; un área oculta no aparece en filtros ni en la home, pero conserva sus asociaciones |

- Asociación N-M (DP-24): un curso o programa puede tener cero, una o varias áreas, mediante `course_subject_areas` y `program_subject_areas`.
- Un área con cursos o programas asociados no se elimina (FK `restrict` desde las tablas de relación); se oculta.
- Los nombres de los ejes son datos, no código: se cargan por la administración (o por seed solo en desarrollo, identificados como ficticios). No se publican sin validación de la institución.
- Índice: (`is_public`, `position_order`).

### course_subject_areas y program_subject_areas

| Atributo | Notas |
|---|---|
| PK (`course_id`, `subject_area_id`) / PK (`program_id`, `subject_area_id`) | Sin atributos adicionales |

- Índice en `subject_area_id` en ambas, para el filtro `/cursos?area=` y la página `/areas/[slug]`.
- FK a `courses` y `programs` con `cascade` (la relación no tiene historial propio; cursos y programas con inscripciones ya están protegidos por `restrict`); FK a `subject_areas` con `restrict`.

### teacher_profiles

Perfil público del docente (Propuesta §04: instructores en el sitio público). Separado de `profiles` para que el sitio público nunca lea la tabla de usuarios.

| Atributo | Notas |
|---|---|
| `profile_id` | PK y FK a `profiles`; el perfil debe tener rol `teacher` |
| `slug` | Único; ruta `/instructores/[slug]` |
| `display_name`, `headline`, `bio` | Texto plano |
| `photo_path` | Ruta en el bucket público |
| `is_public` | Visible en el sitio público |

### courses

| Atributo | Notas |
|---|---|
| `id`, `slug` | `slug` único |
| `title`, `summary`, `description` | Texto plano |
| `cover_path` | Bucket público |
| `level` | Filtro del catálogo; valores a definir con `product-analyst` (provisional: texto con lista controlada en la aplicación) |
| `hours` | Nulable; carga horaria pendiente (Propuesta §13) |
| `status` | Enum `publication_status`: `draft`, `published` |
| `published_at` | Se fija al publicar |
| `search_vector` | Columna generada (`tsvector`, configuración `spanish`) sobre título y resumen, para la búsqueda del catálogo |
| `created_by` | FK a `profiles` |

- Índices: `slug` único, `status`, GIN sobre `search_vector`, `level`.
- Áreas temáticas por `course_subject_areas`; reemplaza la antigua columna `category` (sin migraciones aplicadas, el cambio no es destructivo).
- Un curso con inscripciones no se elimina (FK con `restrict`); se despublica.

### course_teachers

Asignación de docentes a cursos (Propuesta §04 Docentes).

- PK (`course_id`, `teacher_id`). Índice en `teacher_id`.
- `teacher_id` debe corresponder a un perfil con rol `teacher`.

### course_modules

| Atributo | Notas |
|---|---|
| `id`, `course_id` | |
| `title` | |
| `position` | Orden; `unique (course_id, position)` diferible para permitir reordenar en una transacción |

Se agrega `unique (id, course_id)` para permitir la FK compuesta desde `lessons`.

### lessons

| Atributo | Notas |
|---|---|
| `id`, `module_id` | |
| `course_id` | Desnormalizado para RLS e índices; FK compuesta (`module_id`, `course_id`) → `course_modules (id, course_id)` garantiza coherencia |
| `title`, `description` | Texto plano |
| `type` | Enum `lesson_type`: `video`, `resource` (solo materiales y enlaces), `live_session` (enlace a Zoom/Meet) |
| `position` | Igual criterio que en módulos |
| `status` | `publication_status`: permite preparar una lección (por ejemplo, la grabación de una clase) dentro de un curso publicado |
| `bunny_video_id` | Para `video`; `check` de coherencia con `type` |
| `video_duration_seconds` | Informativo |
| `external_url` | Para `live_session`; solo `https` |
| `scheduled_at` | Fecha informativa de la clase en vivo; no es calendario (Propuesta §12) |

- Índices: `module_id`, (`course_id`, `status`).
- Un alumno ve una lección solo si el curso y la lección están publicados y tiene inscripción activa.

### lesson_materials

| Atributo | Notas |
|---|---|
| `id`, `lesson_id`, `course_id` | `course_id` desnormalizado con la misma técnica de FK compuesta |
| `kind` | Enum: `file`, `link` |
| `title`, `position` | |
| `storage_path`, `mime_type`, `size_bytes` | Para `file`; `check` de coherencia con `kind` |
| `url` | Para `link`; solo `https` |
| `created_by` | |

- PDF, documentos, presentaciones, audio e imágenes son `file` con tipos MIME permitidos (Propuesta §02 y §04).
- Índice: `lesson_id`.

### enrollments

| Atributo | Notas |
|---|---|
| `id`, `course_id`, `student_id` | `unique (course_id, student_id)` |
| `status` | Enum `enrollment_status`: `active`, `cancelled` (DP-26) |
| `enrolled_by` | Admin que inscribió o que aprobó la solicitud |
| `enrolled_at` | |
| `cancelled_at`, `cancelled_by` | Obligatorios si `status = 'cancelled'` y nulos si `active` (`check`); `cancelled_by` es el admin que canceló |
| `completed_at` | Se fija al aprobar el curso, en la misma transacción que emite el certificado; base del reporte de egresados |

- Índices: `student_id`, (`course_id`, `status`), (`course_id`, `completed_at`).
- La inscripción dispara el correo de inscripción (Propuesta §04 Comunicación) y queda auditada.
- Sigue siendo la **única unidad de acceso** al contenido: las políticas de lecciones, materiales, cuestionarios, progreso y mensajería no cambian con la incorporación de programas. Una inscripción a programa se materializa en filas de `enrollments` (ver `program_enrollments`).
- Sin FK a programa: por `unique (course_id, student_id)`, un curso compartido por dos programas del mismo alumno tiene una sola inscripción. La pertenencia a programas se deriva por `program_courses`.
- Orígenes: alta manual por admin (se mantiene), aprobación de solicitud o inscripción a programa. Todos pasan por la misma función transaccional de alta, que es idempotente (si existe una inscripción `cancelled`, la reactiva y limpia `cancelled_*`; si existe `active`, no hace nada). La reactivación queda auditada.
- Cancelación (DP-26): solo admin con AAL2, mediante función que fija `cancelled_*` y audita `enrollment.cancelled`. No borra progreso, intentos ni certificados. Una inscripción cancelada no da acceso: todas las políticas y funciones de acceso exigen `status = 'active'` (ya lo hacían). El alumno no se da de baja por sí mismo. En el historial figura como "baja".

### programs

Programas académicos que agrupan cursos (ADR 0009).

| Atributo | Notas |
|---|---|
| `id`, `slug` | `slug` único; ruta `/programas/[slug]` |
| `type` | Enum `program_type`: `diploma` (diplomatura), `specialization` (especialización), `course` (curso), `seminar` (seminario). Clasificación pública; no cambia reglas de negocio |
| `title`, `summary`, `description` | Texto plano |
| `cover_path` | Bucket público |
| `hours` | Nulable; carga horaria informativa (Propuesta §13) |
| `status` | `publication_status` |
| `published_at` | Se fija al publicar |
| `created_by` | FK a `profiles` |

- Índices: `slug` único, (`status`, `type`). Áreas temáticas por `program_subject_areas`.
- Un programa con inscripciones no se elimina (FK `restrict`); se despublica.
- El tipo `course` designa un programa presentado como "curso" (por ejemplo, un curso compuesto por varios cursos de la plataforma); los cursos sueltos siguen existiendo e inscribiéndose sin programa (DP-02). Si la institución prefiere que todo curso público pertenezca a un programa, es una regla de aplicación, sin cambio de esquema. **A confirmar con `product-analyst`.**
- Los programas no tienen docentes propios: los docentes se asignan por curso.

### program_courses

| Atributo | Notas |
|---|---|
| PK (`program_id`, `course_id`) | Un curso puede pertenecer a varios programas |
| `position` | Orden en la ficha; `unique (program_id, position)` diferible |

- Índice: `course_id`.
- FK a `courses` con `restrict`: un curso que integra un programa no se elimina.
- Agregar un curso a un programa **no** inscribe automáticamente a nadie (DP-25); el admin puede inscribir manualmente a los alumnos del programa con la función de alta. Quitar un curso no cancela inscripciones existentes.
- La ficha pública lista solo cursos publicados del programa.

### program_enrollments

| Atributo | Notas |
|---|---|
| `id`, `program_id`, `student_id` | `unique (program_id, student_id)` |
| `status` | Reutiliza `enrollment_status` (`active`, `cancelled`) |
| `enrolled_by`, `enrolled_at` | |
| `cancelled_at`, `cancelled_by` | Mismo `check` que en `enrollments` (DP-26) |
| `completed_at` | Se fija cuando todas las inscripciones a cursos del programa tienen `completed_at`; lo actualiza la función de emisión de certificados en la misma transacción |

- Índices: `student_id`, (`program_id`, `status`).
- Alta mediante función transaccional: inserta la fila y crea o reactiva una inscripción por cada curso del programa **vigente en ese momento** (DP-25; publicado o no, el acceso al contenido sigue condicionado a la publicación del curso y la lección). Audita `program_enrollment.created`.
- "Todos los cursos del programa" para `completed_at` se evalúa sobre la composición actual de `program_courses`.
- Cancelación solo por admin con AAL2 (DP-26), auditada como `program_enrollment.cancelled`. No cancela las inscripciones a sus cursos (pueden provenir de otro programa o de un alta individual); el admin las cancela una por una. Despublicar un programa conserva sus inscripciones.
- Sin certificado de programa en Fase 1 (no está en la ampliación aprobada); si se pide, se agrega `certificates.program_id` con `check` de exclusión (curso o programa) sin migración destructiva.
- Se elige una tabla propia en lugar de reutilizar `enrollments` con `program_id` nulable porque el acceso, el progreso y los certificados dependen de `enrollments` por curso; mezclar dos granularidades obligaría a filtrar por tipo en todas las políticas existentes.

### enrollment_requests

Solicitud de inscripción desde el portal, sin pagos (ADR 0009).

| Atributo | Notas |
|---|---|
| `id`, `student_id` | |
| `course_id`, `program_id` | Ambos nulables; `check` de exactamente uno no nulo |
| `status` | Enum `request_status`: `pending`, `approved`, `rejected`, `cancelled` (DP-27) |
| `requested_at` | |
| `reviewed_by`, `reviewed_at` | Obligatorios si `status` es `approved` o `rejected` (`check`) |
| `review_note` | Nulable; motivo opcional del rechazo, texto plano con longitud máxima; se incluye en el correo de rechazo |
| `cancelled_at` | Obligatorio si `status = 'cancelled'` (`check`) |

- Índices únicos parciales: una solicitud `pending` por (`student_id`, `course_id`) y por (`student_id`, `program_id`). Limita además el abuso: un alumno no puede acumular solicitudes repetidas.
- Índices: (`status`, `requested_at`) para la bandeja del admin, `student_id`, `course_id`, `program_id`.
- Creación mediante función: verifica perfil activo con correo confirmado, destino publicado y que no exista inscripción activa al mismo destino. El alumno no inserta filas directamente.
- Aprobación mediante función transaccional (solo admin con AAL2): bloquea la solicitud (`for update`), exige `pending`, crea las inscripciones con la misma función de alta (curso o programa), fija `reviewed_*` y audita `enrollment_request.approved`. El correo de inscripción se envía después de confirmar la transacción.
- Rechazo: fija `rejected`, `reviewed_*` y `review_note` opcional, audita `enrollment_request.rejected`. El correo de rechazo (con el motivo, si existe) se envía después de confirmar la transacción.
- Cancelación por el propio alumno (DP-27): mediante función, solo sobre solicitudes propias en `pending`; fija `cancelled` y `cancelled_at`. Libera el índice único parcial, por lo que puede volver a solicitar.
- Las solicitudes resueltas son inmutables y quedan como historial.
- Si el curso o programa se despublica con solicitudes pendientes, estas siguen visibles para el admin, que decide.

### lesson_progress

| Atributo | Notas |
|---|---|
| PK (`student_id`, `lesson_id`) | |
| `course_id` | Desnormalizado para calcular porcentaje y "retomar" sin uniones costosas |
| `last_viewed_at` | Actualizado al abrir la lección |
| `completed_at` | Nulable |

- "Continuar donde quedó": lección con mayor `last_viewed_at` del curso. Índice (`student_id`, `course_id`, `last_viewed_at desc`).
- Solo se escribe progreso sobre lecciones accesibles (inscripción activa y lección publicada), verificado en servidor y RLS.
- Opcional a confirmar: `video_position_seconds` para retomar dentro del video.

### quizzes

| Atributo | Notas |
|---|---|
| `id`, `course_id` | |
| `module_id` | Nulable; ubica el cuestionario en la navegación |
| `title`, `description` | |
| `max_attempts` | Entero positivo; nulo = sin límite (confirmar con `product-analyst`) |
| `time_limit_minutes` | Nulable = sin límite |
| `passing_score` | 0 a 100 (`check`) |
| `status` | `publication_status` |

### quiz_questions

| Atributo | Notas |
|---|---|
| `id`, `quiz_id`, `position` | |
| `type` | Enum `question_type`: `multiple_choice`, `true_false` |
| `prompt` | Texto plano |
| `points` | Entero positivo, por defecto 1 |

### quiz_options

| Atributo | Notas |
|---|---|
| `id`, `question_id`, `position` | |
| `text` | |
| `is_correct` | **Nunca legible por alumnos** |

- Regla provisional: exactamente una opción correcta por pregunta (`true_false` con dos opciones fijas). Opción múltiple con varias correctas queda a confirmar.
- RLS es por fila, no por columna: los alumnos no tienen lectura directa sobre `quiz_options`. Las preguntas de un intento se obtienen mediante una función o vista que excluye `is_correct` y solo responde si el alumno tiene un intento en curso. Detalle a cargo de `backend-security`.
- Integridad histórica: un cuestionario con intentos entregados no permite modificar ni eliminar preguntas u opciones (provisional; la alternativa es versionar cuestionarios, más compleja).

### quiz_attempts

| Atributo | Notas |
|---|---|
| `id`, `quiz_id`, `student_id` | |
| `attempt_number` | `unique (quiz_id, student_id, attempt_number)` |
| `status` | Enum `attempt_status`: `in_progress`, `submitted`, `expired` |
| `started_at`, `deadline_at` | `deadline_at` calculado en la base al iniciar, si hay límite de tiempo |
| `submitted_at` | |
| `score` | 0 a 100, calculado en la base |
| `passed` | `score >= passing_score` al momento de corregir |

- Índice único parcial: un solo intento `in_progress` por (`quiz_id`, `student_id`).
- Inicio y entrega mediante funciones transaccionales: verifican inscripción activa, límite de intentos (con bloqueo para evitar carreras) y plazo. El tiempo se mide con el reloj del servidor, nunca del cliente.
- Al vencer el plazo, el intento se corrige con las respuestas guardadas y queda `expired` (provisional; confirmar con `product-analyst`).
- Índice: (`student_id`, `quiz_id`).

### attempt_answers

| Atributo | Notas |
|---|---|
| PK (`attempt_id`, `question_id`) | |
| `selected_option_id` | FK a `quiz_options`; la opción debe pertenecer a la pregunta |
| `is_correct` | Calculado al corregir |
| `answered_at` | |

- Las respuestas se guardan a medida que el alumno responde, para que un vencimiento o una desconexión no pierdan lo respondido.
- Solo se escriben mientras el intento está `in_progress` y antes de `deadline_at`.

### certificates

| Atributo | Notas |
|---|---|
| `id` | |
| `code` | Único, aleatorio, no secuencial, de alta entropía y legible (por ejemplo, base32 sin caracteres ambiguos); se usa en `/certificados/[codigo]` |
| `student_id`, `course_id` | `unique (student_id, course_id)`: una sola emisión por aprobación (instrucciones del director) |
| `issued_at` | |
| `student_name`, `course_title`, `course_hours` | Datos congelados al emitir, para que la validación muestre lo certificado aunque luego cambie el curso o el perfil |

- Emisión automática al aprobar (Propuesta §04): función transaccional que evalúa la elegibilidad, inserta con `on conflict do nothing`, fija `enrollments.completed_at`, fija `program_enrollments.completed_at` de los programas activos del alumno que queden con todos sus cursos completados, y audita. El correo se envía solo si la inserción ocurrió.
- Validación pública mediante función que recibe el código y devuelve solo los datos mínimos a validar (pendiente, Propuesta §13); sin lectura pública de la tabla, para impedir listados.
- Índices: `code` único, `student_id`.

### conversations

| Atributo | Notas |
|---|---|
| `id` | |
| `kind` | Enum: `course_inquiry` (alumno ↔ docentes del curso), `direct` (admin ↔ cualquier usuario) |
| `course_id` | Obligatorio para `course_inquiry` |
| `lesson_id` | Nulable; consulta iniciada desde una lección |
| `student_id` | Autor de la consulta en `course_inquiry` |
| `subject` | |
| `created_by`, `created_at` | |
| `last_message_at` | Para ordenar bandejas |

- Acceso a `course_inquiry`: el alumno autor y los docentes asignados al curso. Acceso a `direct`: los miembros.
- El alumno solo inicia consultas en cursos con inscripción activa.
- Índices: `course_id`, `student_id`, `last_message_at`.

### conversation_members

| Atributo | Notas |
|---|---|
| PK (`conversation_id`, `user_id`) | |
| `last_read_at` | Base de la bandeja de no leídos |

- Para `direct`, define quién participa. Para `course_inquiry`, se agrega la fila del docente cuando lee o responde, para registrar su lectura.
- Índice: `user_id`.

### messages

| Atributo | Notas |
|---|---|
| `id`, `conversation_id`, `sender_id` | |
| `body` | Texto plano con longitud máxima (`check`); se renderiza escapado |
| `created_at` | |

- Inmutables en Fase 1: sin edición ni borrado.
- No leídos: mensajes con `created_at > last_read_at` del usuario y `sender_id` distinto de él.
- Cada mensaje nuevo dispara el aviso por correo a la otra parte (Propuesta §04).
- Índice: (`conversation_id`, `created_at`).

### audit_log

| Atributo | Notas |
|---|---|
| `id` | `bigint` identidad |
| `actor_id` | FK a `profiles`, nulable para acciones del sistema |
| `action` | Catálogo cerrado (por ejemplo `user.role_changed`, `user.deactivated`, `enrollment.created`, `enrollment.cancelled`, `course.published`, `certificate.issued`, `program.published`, `program_enrollment.created`, `program_enrollment.cancelled`, `enrollment_request.approved`, `enrollment_request.rejected`, `post.published`) |
| `entity_type`, `entity_id` | |
| `metadata` | `jsonb` sin secretos ni datos sensibles innecesarios |
| `ip_address` | Dato personal: guardarlo o no y su retención se define en `plan-de-seguridad.md` (Ley 25.326) |
| `created_at` | |

- Solo inserción, mediante función o trigger del servidor; nadie actualiza ni borra por la API, tampoco el admin.
- Índices: `created_at desc`, `actor_id`, (`entity_type`, `entity_id`).

## Contenido institucional (ADR 0009)

Administrable solo por el admin. Tres tablas en lugar de una genérica: autoridades, convenios/certificaciones y publicaciones tienen atributos y reglas distintas (persona con cargo; organización con vigencia; texto con autor y fecha de publicación). Una tabla única dejaría la mayoría de las columnas nulables según el tipo y trasladaría la validación a `check` condicionales. Sí se unifican los pares que comparten forma y reglas: convenios con certificaciones, y noticias con investigaciones.

Imágenes en el bucket público `public-assets` bajo `site/{tabla}/{uuid}-{nombre-saneado}`. La ruta con `uuid` evita que se adivinen imágenes de borradores; un borrador no se lista ni se expone por la API pública.

### authorities

| Atributo | Notas |
|---|---|
| `id` | |
| `full_name`, `position` | Obligatorios; `position` es el cargo (por ejemplo, "Director académico") |
| `bio` | Texto plano, nulable |
| `photo_path`, `photo_alt` | Nulables |
| `position_order` | Orden de presentación; `unique` diferible |
| `is_public` | Visible en el sitio |

- Independiente de `profiles`: una autoridad puede no tener cuenta en la plataforma.
- Índice: (`is_public`, `position_order`).

### affiliations

Convenios y certificaciones institucionales.

| Atributo | Notas |
|---|---|
| `id` | |
| `kind` | Enum `affiliation_kind`: `agreement` (convenio), `certification` (certificación) |
| `organization_name`, `title` | Obligatorios |
| `description` | Texto plano |
| `logo_path`, `logo_alt` | Nulables |
| `url` | Nulable; solo `https` |
| `valid_from`, `valid_until` | `date` nulables; `check` `valid_until >= valid_from` |
| `position_order`, `is_public` | |

- No existe ningún atributo que represente acreditación oficial ni sello de validez oficial: el esquema no permite afirmarla. Los textos los carga la institución y su veracidad es responsabilidad de ella (Propuesta §11); la interfaz no agrega distintivos de acreditación.
- Índice: (`kind`, `is_public`, `position_order`).

### posts

Noticias e investigaciones.

| Atributo | Notas |
|---|---|
| `id` | |
| `kind` | Enum `post_kind`: `news`, `research` |
| `slug` | `unique (kind, slug)`; rutas `/noticias/[slug]` e `/investigaciones/[slug]` |
| `title`, `summary` | Obligatorios |
| `body` | Texto plano con párrafos, renderizado escapado. Formato enriquecido (Markdown) requiere una dependencia de renderizado y saneo: **pendiente de aprobación** |
| `author_name` | Texto obligatorio mostrado como autor o autores; permite autores sin cuenta (habitual en investigaciones) |
| `cover_path`, `cover_alt` | Nulables; `cover_alt` obligatorio si hay imagen (`check`) |
| `status` | `publication_status` (`draft`, `published`) |
| `published_at` | Fecha mostrada; se fija al publicar si está vacía y el admin puede editarla (por ejemplo, fecha original de una investigación) |
| `created_by` | FK a `profiles` (quién cargó la publicación; dato interno, no se muestra) |

- `check`: `status = 'published'` exige `published_at` no nulo.
- Índices: `unique (kind, slug)`, (`kind`, `status`, `published_at desc`) para los listados paginados.
- Publicar revalida las rutas públicas afectadas y el sitemap; queda auditado (`post.published`).

## Historial académico (ADR 0009)

Sin tabla propia: se deriva de `enrollments`, `program_enrollments`, `program_courses`, `quiz_attempts`, `certificates` y `lesson_progress`, para no duplicar estados que ya existen.

| Elemento | Origen |
|---|---|
| Cursos y estado | `enrollments`: `active` sin `completed_at` = en curso; con `completed_at` = aprobado; `cancelled` = baja |
| Programas y estado | `program_enrollments` con el mismo criterio; avance = cursos completados sobre cursos del programa |
| Notas | Mejor `score` entregado por cuestionario publicado (DP-17) y si está aprobado |
| Certificados | `certificates` del alumno, con enlace a la validación pública |
| Avance | Porcentaje de lecciones publicadas completadas |

- Sin nota global del curso (DP-28): se muestran la nota que cuenta de cada cuestionario y el estado del curso. El certificado no muestra nota.
- Se implementa como función SQL `security invoker` paginada que recibe `student_id` y respeta RLS de las tablas de origen: el alumno obtiene el propio, el docente solo lo correspondiente a sus cursos, el admin todo.
- Índices necesarios ya existen (`enrollments.student_id`, `program_enrollments.student_id`, `quiz_attempts (student_id, quiz_id)`, `certificates.student_id`).

## Consultas de reportes (Propuesta §04 Reportes)

- Progreso por alumno y por curso: agregados sobre `lesson_progress` y lecciones publicadas.
- Inscriptos y egresados por curso: `enrollments` (`status = active`) y `completed_at` no nulo.
- Inscriptos y egresados por programa: `program_enrollments` con el mismo criterio.
- Indicadores generales del admin: totales de alumnos activos, cursos publicados, inscripciones y certificados; se suma la cantidad de solicitudes pendientes.
- Se implementan como funciones SQL o vistas con permisos acotados (admin: todo; docente: solo sus cursos), paginadas.

## RLS: entidades y criterio general

Todas las tablas del esquema `public` tienen RLS habilitado (`CLAUDE.md` §4). Criterio general; las políticas concretas las define `backend-security`.

| Entidad | Admin | Docente | Alumno | Anónimo |
|---|---|---|---|---|
| `profiles` | Lectura y edición | Lectura propia y de alumnos inscriptos en sus cursos | Lectura y edición limitada del propio perfil (sin `role` ni `is_active`) | Sin acceso |
| `teacher_profiles` | Total | Edición del propio | Lectura de públicos | Lectura de `is_public` |
| `courses`, `course_modules`, `lessons`, `lesson_materials` | Total | Lectura y edición de cursos asignados (publicar: a confirmar si es solo admin) | Catálogo de cursos publicados; contenido (lecciones y materiales) publicado solo con inscripción activa | Catálogo de cursos publicados; sin lectura de `lessons` ni materiales (si la ficha muestra el temario, se expone solo títulos mediante vista o función, nunca filas de `lessons` con `bunny_video_id`) |
| `course_teachers` | Total | Lectura propia | Lectura de cursos inscriptos | Lectura para cursos publicados (instructores en la ficha) |
| `enrollments` | Total | Lectura en sus cursos | Lectura propia | Sin acceso |
| `lesson_progress` | Lectura | Lectura en sus cursos | Lectura y escritura propia sobre lecciones accesibles | Sin acceso |
| `quizzes`, `quiz_questions` | Total | Edición en sus cursos | Lectura de publicados con inscripción activa (preguntas solo vía función de intento) | Sin acceso |
| `quiz_options` | Total | Edición en sus cursos | **Sin lectura directa** | Sin acceso |
| `quiz_attempts`, `attempt_answers` | Lectura | Lectura en sus cursos | Lectura propia; escritura solo vía funciones | Sin acceso |
| `certificates` | Lectura | Lectura en sus cursos | Lectura propia | Solo validación por código vía función |
| `conversations`, `conversation_members`, `messages` | Las propias y crear `direct` con cualquiera; lectura de consultas ajenas pendiente | `course_inquiry` de sus cursos y `direct` propias | Las propias | Sin acceso |
| `audit_log` | Lectura | Sin acceso | Sin acceso | Sin acceso |
| `subject_areas` | Total | Lectura | Lectura de `is_public` | Lectura de `is_public` |
| `course_subject_areas`, `program_subject_areas` | Total | Lectura | Lectura de filas de cursos o programas publicados y áreas públicas | Igual que alumno |
| `programs`, `program_courses` | Total | Lectura de publicados (y de los que contienen cursos asignados) | Lectura de publicados; de programas inscriptos aunque se despubliquen | Lectura de publicados; `program_courses` solo de programas publicados, y la ficha muestra solo cursos publicados |
| `program_enrollments` | Total; escritura solo vía función | Lectura de alumnos de programas que contienen sus cursos (solo para el historial acotado) | Lectura propia | Sin acceso |
| `enrollment_requests` | Lectura; aprobar y rechazar solo vía función | Sin acceso | Lectura propia (incluido `review_note`); creación y cancelación de pendientes propias solo vía función | Sin acceso |
| `authorities`, `affiliations` | Total | Sin acceso de escritura; lectura de públicos | Lectura de `is_public` | Lectura de `is_public` |
| `posts` | Total | Lectura de publicados | Lectura de publicados | Lectura de `status = 'published'` |

Criterios transversales:

- Perfil inactivo = sin acceso en ninguna política.
- Operaciones administrativas exigen AAL2 en la política (`auth.jwt()`), además de la verificación en servidor (Propuesta §09).
- Las funciones auxiliares de rol y pertenencia (`is_admin()`, `is_teacher_of(course_id)`, `is_enrolled(course_id)`) se definen una vez y se reutilizan en todas las políticas.
- Las tablas de Storage (`storage.objects`) siguen el mismo criterio por ruta.
- Ampliación (ADR 0009): las funciones de alta de inscripción, inscripción a programa, solicitud y aprobación son `security definer` con `search_path` fijo, verifican rol, perfil activo y AAL2 (admin) dentro de la función y no se exponen a `anon`. La creación de solicitudes exige además correo confirmado (`auth.users.email_confirmed_at`).
- Los usuarios recién registrados tienen rol `student` sin inscripciones: no ganan acceso a contenido hasta que una solicitud se aprueba o el admin los inscribe. Las políticas existentes de contenido no cambian.
- Escritura del contenido institucional, áreas y programas: solo admin con AAL2.
- La cancelación de inscripciones (cursos y programas) es una función de admin con AAL2; `enrollments` y `program_enrollments` no admiten `update` directo de `status` por la API.
- La lectura anónima de `programs`, `posts`, `authorities`, `affiliations`, `subject_areas` y sus tablas de relación usa el cliente sin cookies del sitio público (`arquitectura.md` §4); `created_by` de `posts` y `programs` no se selecciona en consultas públicas (si se requiere aislamiento por columna, vista pública con columnas limitadas).

## Extensiones previstas para la Fase 2 (no se implementan)

| Necesidad (Propuesta §04, §07) | Extensión prevista |
|---|---|
| Coordinador y tutor | Nuevos valores en `user_role`; asignaciones a grupos |
| Permisos configurables | Tablas `roles`/`permissions` que reemplazan gradualmente al enum (migración en dos pasos) |
| Grupos y cohortes, inscripción masiva | Tabla `cohorts`; `enrollments.cohort_id` y `program_enrollments.cohort_id` nulables (programas por cohortes) |
| Preguntas abiertas y entregas | Nuevo `question_type`; `attempt_answers.answer_text`, `manual_score`, `graded_by`; tabla de entregas con archivos en Storage |
| Banco de preguntas y evaluaciones aleatorias | Preguntas independientes del cuestionario y tabla de selección por intento |
| Varios modelos, anulación y reemisión de certificados | `certificate_templates`; `certificates.status` y `revoked_at`; unicidad parcial sobre vigentes |
| Certificado de programa (si se aprueba) | `certificates.program_id` nulable con `check` de curso o programa |
| Adjuntos, mensajes grupales, chat en tiempo real | `message_attachments`; `conversations.kind` ampliado; Supabase Realtime |
| Avisos, notificaciones, foros, encuestas | Módulos y tablas nuevos |
| Marcadores, favoritos y notas | Tablas por alumno y lección |
| Rutas de aprendizaje (programas pasan a Fase 1, ADR 0009) | Correlatividades sobre `program_courses` (`prerequisite_course_id` o tabla de prerrequisitos) |
| Historial académico completo (la versión básica pasa a Fase 1) | Se amplía la función de historial; sin tabla nueva mientras los estados sigan derivándose |
| Biblioteca de recursos con etiquetas | `resources`, `tags` |
| Gamificación y CTF sin máquinas virtuales | Módulos nuevos; flags validados en servidor |
