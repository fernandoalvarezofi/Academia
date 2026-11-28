# 0009 — Ampliación del alcance de Fase 1: programas, áreas, solicitudes, registro, contenido institucional e historial

- Estado: Aceptado (por instrucción del responsable del proyecto)
- Fecha: 28 de noviembre de 2026
- Reemplaza: DP-03 provisional de ADR 0007 (sin registro público). Ajusta DP-02 (programas pasan de Fase 2 a Fase 1).

## Contexto

El responsable autorizó el 28/11/2026 ampliar la Fase 1 con: programas académicos que agrupan cursos (diplomatura, especialización, curso, seminario) con ficha pública e inscripción; contenido institucional administrable (autoridades, convenios y certificaciones sin afirmar acreditación oficial, noticias e investigaciones); solicitudes de inscripción sin pagos aprobadas por el administrador; registro público con verificación de correo y protección anti-automatización; historial académico del alumno. El coordinador agregó áreas temáticas administrables según los ejes de acción de la institución (`docs/plan-de-desarrollo/relevamiento-cliclex.md`). La Propuesta ubicaba programas e historial completo en Fase 2 (§04).

Detalle en `docs/arquitectura/modelo-de-datos.md` y `docs/arquitectura/arquitectura.md`.

## Decisión

1. **La inscripción a curso sigue siendo la única unidad de acceso.** `programs` agrupa cursos por `program_courses` (N-M). `program_enrollments` registra la inscripción al programa y, en la misma transacción, crea o reactiva una fila de `enrollments` por cada curso vigente en ese momento; agregar después un curso al programa no inscribe a nadie (DP-25). El admin puede cancelar inscripciones a cursos y programas (`cancelled`, con fecha y autor) sin borrar progreso, intentos ni certificados (DP-26). Las políticas RLS de contenido, progreso, evaluaciones, certificados y mensajería no cambian.
2. **Solicitudes de inscripción en una tabla única** `enrollment_requests` con destino curso o programa (`check` de exactamente uno), estados `pending`, `approved`, `rejected` y unicidad parcial de solicitud pendiente por destino. Creación y resolución solo mediante funciones transaccionales; la aprobación (admin con AAL2) reutiliza la función idempotente de alta.
3. **Registro público con Supabase Auth**, confirmación de correo obligatoria y captcha integrado de Supabase Auth. El trigger de perfil asigna siempre `student` y toma solo `full_name` de los metadatos. En producción el registro se habilita solo con el captcha configurado; el proveedor sigue pendiente (ADR 0007).
4. **Áreas temáticas como tabla administrable** `subject_areas`, asociada N-M a cursos y programas (`course_subject_areas`, `program_subject_areas`; DP-24). Reemplaza la columna `courses.category` (no hay migraciones aplicadas).
5. **Contenido institucional en tres tablas:** `authorities`, `affiliations` (convenios y certificaciones, `kind`) y `posts` (noticias e investigaciones, `kind`). Ninguna columna representa acreditación oficial.
6. **Historial académico derivado**, sin tabla propia: función SQL paginada sobre inscripciones, programas, intentos y certificados, que respeta RLS.
7. Módulos nuevos: `subject-areas`, `programs`, `academic-record`, `institutional`. Las solicitudes y la inscripción a programas se ubican en `enrollments`, que ya es dueño del alta.

## Alternativas consideradas

- **`enrollments` con `program_id` nulable para inscribir a programas:** mezcla dos granularidades en la tabla que gobierna el acceso y obliga a filtrar por tipo en todas las políticas. Descartada.
- **Acceso al contenido por pertenencia a programa (sin materializar inscripciones):** duplica la lógica de acceso en cada política y en Storage. Descartada.
- **Una tabla de solicitudes por destino** (`course_requests`, `program_requests`): duplica estados, funciones y bandeja. Descartada.
- **Inserción directa de solicitudes con RLS:** no puede verificar de forma atómica destino publicado, inscripción existente y correo confirmado. Descartada en favor de función.
- **Una tabla genérica de contenido institucional:** la mayoría de las columnas serían nulables según el tipo y la validación pasaría a `check` condicionales. Descartada; sí se unifican los pares de igual forma.
- **Enum para áreas temáticas:** requiere migración para cada cambio. Descartada por pedido de administración.
- **Un área principal por curso (FK):** más simple, pero contradice lo adoptado en ADR 0008 (una o más áreas). Descartada por el director (DP-24).
- **Tabla materializada de historial:** duplica estados ya existentes y exige sincronización. Descartada.
- **Habilitar el registro en producción sin captcha:** contradice Propuesta §09. Descartada.

## Consecuencias

- `backend-security` redacta migraciones y RLS para diez tablas nuevas (`subject_areas`, `course_subject_areas`, `program_subject_areas`, `programs`, `program_courses`, `program_enrollments`, `enrollment_requests`, `authorities`, `affiliations`, `posts`), las funciones transaccionales (alta idempotente, inscripción a programa, cancelación de inscripciones, creación, resolución y cancelación de solicitudes), la función de historial y el ajuste del trigger de perfiles y de la emisión de certificados (`program_enrollments.completed_at`).
- `frontend` suma rutas públicas (`/programas`, `/areas/[slug]`, `/autoridades`, `/convenios-y-certificaciones`, `/noticias`, `/investigaciones`), de campus (`/campus/programas/[slug]`, `/campus/solicitudes`, `/campus/historial`) y de administración (`/admin/programas`, `/admin/areas`, `/admin/solicitudes`, `/admin/institucional/*`, `/admin/alumnos/[id]/historial`), y `/registro` operativo.
- `ux-ui` diseña ficha de programa, home con áreas, listados de publicaciones e historial.
- `qa-auditor` suma casos permitido y denegado por rol para cada tabla nueva, la aprobación concurrente de una solicitud, el rechazo de metadatos de rol en el registro y la no enumeración de cuentas.
- Decisiones del director sobre DP-24 a DP-29 incorporadas: áreas N-M; inscripción a programa solo a sus cursos vigentes; cancelación de inscripciones por admin; `enrollment_requests` con `review_note`, correo de rechazo y estado `cancelled` por el alumno; sin nota global del curso; `profiles.privacy_accepted_at` obligatorio en cuentas autorregistradas.
- Siguen abiertos con `product-analyst`: cierre de solicitudes por curso o programa y formato enriquecido de publicaciones.
- Pendientes con costo o cuenta institucional: proveedor de captcha y proveedor de correo de producción (necesarios para habilitar el registro público en producción). Formato Markdown en publicaciones requiere una dependencia nueva, pendiente de aprobación.
- Todas las ampliaciones del esquema son aditivas; las variantes a confirmar se resuelven con columnas o tablas nuevas, sin migraciones destructivas.
