# Definiciones pendientes

Fuente: Propuesta §13; Director "Definiciones pendientes" ("si una definición bloquea una decisión importante, se consulta; si no, se usa una decisión provisional documentada y reversible").

Todas las alternativas provisionales de este documento están **NO APROBADAS**. Requieren confirmación del usuario a través del director antes de usarse.

## Resumen

| ID | Tema | Origen | Bloquea | Decisión bloqueada |
|---|---|---|---|---|
| DP-01 | Identidad institucional | §13; Director | No | Cierre visual y modelo final de certificado |
| DP-02 | Modelo académico | §13; Director | Sí | Modelo de datos de cursos y su extensión a cohortes/programas |
| DP-03 | Modalidad de acceso | §13; Director | Sí | Existencia de registro autónomo y flujo de autenticación |
| DP-04 | Volumen de usuarios | §13; Director | No (desarrollo) / Sí (producción) | Planes de Supabase, Vercel y Bunny |
| DP-05 | Volumen de video | §13; Director | No | Límites de carga y costos de Bunny |
| DP-06 | Certificados: aprobación, carga horaria, asistencia, datos | §13; Director | Sí | Lógica de emisión automática y datos del certificado |
| DP-07 | Clases en vivo: frecuencia y herramienta | §13; Director | No | Validación del enlace |
| DP-08 | Laboratorios | §13; Director | No (Fase 1) | Diseño de Fase 3 |
| DP-09 | Condiciones comerciales | §13; Director | No | Titularidad del repositorio y soporte posterior |
| DP-10 | Regla de lección completada | Análisis (Propuesta §04 Campus) | Sí | Cálculo de progreso, reportes de completados y posiblemente aprobación |
| DP-11 | Criterios de búsqueda y filtros del catálogo | Análisis (§04 Sitio público) | No | Atributos del curso |
| DP-12 | Contenidos institucionales, perfil docente y destinatario de consultas | Análisis (§04) | No | — |
| DP-13 | Indicadores del panel de administración | Análisis (§04 Perfiles) | No | — |
| DP-14 | Proveedor de correo | Análisis (§04 Comunicación, §11) | Sí | Dependencia externa fuera del stack de CLAUDE.md §2 |
| DP-15 | Ley 25.326: textos legales y contenido de correos | Análisis (§09) | No (desarrollo) / Sí (producción) | Lanzamiento |
| DP-16 | Ciclo de vida de datos y autogestión de cuenta | Análisis (§04 Alumnos, Cursos) | Sí | Estrategia de eliminación y estados en el modelo de datos |
| DP-17 | Reglas de evaluación | Análisis (§04 Evaluaciones) | Sí | Cálculo de aprobación (depende DP-06) |

## Detalle

### DP-01 Identidad institucional
- Pendiente: nombre, logotipo, colores, tipografías y lineamientos (Propuesta §13, §11).
- Impacto: sitio público, certificado (RF-CER-01), remitente de correos, sistema de diseño.
- Bloquea: no. El Director autoriza decisiones visuales provisionales documentadas.
- Provisional (NO aprobada): identidad provisional definida por `ux-ui` en `docs/diseno/`, aislada en tokens; nombre mostrado "Academia de Ciberseguridad" como texto provisional reemplazable por configuración.

### DP-02 Modelo académico
- Pendiente: cursos libres, cohortes, carreras, formación institucional o combinación (Propuesta §13).
- Impacto: estructura de cursos, inscripción, reportes, ficha de curso, cantidad de docentes por curso.
- Bloquea: sí. Define si el modelo de datos debe anticipar cohortes y programas (Fase 2).
- Provisional (NO aprobada): cursos independientes con inscripción individual y uno o más docentes por curso; el modelo no impide agregar cohortes y programas en Fase 2 sin migraciones destructivas.

### DP-03 Modalidad de acceso
- Pendiente: inscripción gestionada, acceso institucional o venta individual futura (Propuesta §13).
- Impacto: registro autónomo, protección antiautomatización del registro, flujo de alta (ver D-06).
- Bloquea: sí. Decide si existe un formulario público de registro.
- Provisional (NO aprobada): solo inscripción gestionada; las cuentas las crea ADM; sin registro público. Es la opción más restrictiva y coincide con "inscripción manual" (§04 Alumnos). Agregar registro después no requiere deshacer nada.

### DP-04 Volumen de usuarios
- Pendiente: alumnos al lanzamiento y a 12 meses; simultáneos en pico (Propuesta §13).
- Impacto: dimensionamiento y costos de terceros (Propuesta §12).
- Bloquea: no para desarrollo; sí para elegir planes antes de producción.
- Provisional (NO aprobada): desarrollar con paginación e índices según CLAUDE.md §5; elegir planes al cierre de Fase 1 con el dato real.

### DP-05 Volumen de video
- Pendiente: horas al lanzamiento y crecimiento (Propuesta §13).
- Impacto: costos de Bunny Stream, límite de tamaño de carga (RF-VID-01, RF-CUR-03).
- Bloquea: no.
- Provisional (NO aprobada): límites de tamaño configurables, fijados por `architect` y documentados.

### DP-06 Certificados
- Pendiente: criterios de aprobación, carga horaria, asistencia y datos a validar (Propuesta §13).
- Impacto: RF-CER-01, RF-CER-02, RF-CER-05, RF-CAM-07, RF-REP-04, datos del alumno a solicitar en RF-ALU-01.
- Bloquea: sí. Sin regla de aprobación no se puede implementar la emisión automática.
- Provisional (NO aprobada): curso aprobado cuando el alumno aprueba todos los cuestionarios publicados del curso (nota ≥ mínima); si el curso no tiene cuestionarios, cuando completa todas las lecciones. Certificado con nombre completo del alumno, nombre del curso, fecha de emisión y código. Sin asistencia (no existe control de asistencia en Fase 1, ver D-15). Carga horaria solo si se confirma como dato del curso. Formato: PDF descargable.

### DP-07 Clases en vivo
- Pendiente: frecuencia y herramienta (Zoom, Meet u otra) (Propuesta §13).
- Impacto: RF-VID-04.
- Bloquea: no.
- Provisional (NO aprobada): aceptar solo URLs `https`; sin restricción de dominio hasta conocer la herramienta.

### DP-08 Laboratorios
- Pendiente: tipos de prácticas, tecnologías, alumnos simultáneos, duración de sesión, presupuesto (Propuesta §13, §04).
- Impacto: Fase 3 completa.
- Bloquea: no en Fase 1.
- Provisional (NO aprobada): ninguna implementación; solo previsión de integración al campus (RNF-ARQ-01).

### DP-09 Condiciones comerciales
- Pendiente: garantía, soporte, mantenimiento, titularidad del código (Propuesta §13).
- Impacto: dueño del repositorio GitHub y de cuentas (§11), acompañamiento posterior (§10 ENT-09).
- Bloquea: no para desarrollo.
- Provisional (NO aprobada): ninguna; fuera del área técnica.

### DP-10 Regla de lección completada
- Pendiente: la propuesta exige "avance por lección" sin definir cuándo una lección está completa (§04 Campus).
- Impacto: RF-CAM-04, RF-CAM-05, RF-REP-02, RF-REP-04, DP-06.
- Bloquea: sí (cálculo de progreso).
- Provisional (NO aprobada): el alumno marca la lección como completada con una acción explícita; sin seguimiento del porcentaje visto del video.

### DP-11 Búsqueda y filtros del catálogo
- Pendiente: campos buscables y criterios de filtro (§04 Sitio público).
- Impacto: RF-CAT-03, RF-CAT-04 y atributos del curso.
- Bloquea: no.
- Provisional (NO aprobada): búsqueda por título y descripción; filtro por docente. Atributos nuevos (categoría, nivel, modalidad) solo con aprobación.

### DP-12 Contenidos institucionales, perfil docente y destinatario de consultas
- Pendiente: quién edita preguntas frecuentes y perfil del docente; si contacto es formulario o datos; destino del formulario; qué docente recibe la consulta si hay varios (§04).
- Impacto: RF-CAT-07, RF-CAT-08, RF-DOC-01, RF-MSJ-01.
- Bloquea: no.
- Provisional (NO aprobada): ADM edita preguntas frecuentes y perfiles de docente; contacto muestra los datos que provea la institución, sin formulario; la consulta la ven y pueden responder todos los docentes asignados al curso.

### DP-13 Indicadores del panel
- Pendiente: qué indicadores generales (§04 Perfiles).
- Impacto: RF-ADM-04.
- Bloquea: no.
- Provisional (NO aprobada): alumnos activos, cursos publicados, inscripciones totales, certificados emitidos; todos derivados de datos de Fase 1.

### DP-14 Proveedor de correo
- Pendiente: la propuesta exige correos (§04 Comunicación, Mensajería) y una cuenta de correo de la institución (§11), pero §08 no nombra proveedor y CLAUDE.md §2 no lo incluye en el stack.
- Impacto: RF-COM-01 a RF-COM-04, RF-MSJ-03.
- Bloquea: sí. Incorporar un servicio externo requiere aprobación (CLAUDE.md §2).
- Provisional (NO aprobada): `architect` propone proveedor SMTP transaccional en un ADR; en desarrollo se usa el correo integrado de Supabase Auth.

### DP-15 Ley 25.326 y contenido de correos
- Pendiente: política de privacidad, términos, consentimiento y canal de ejercicio de derechos (§09); si los avisos incluyen el texto del mensaje.
- Impacto: RNF-SEG-07, RF-MSJ-03.
- Bloquea: no para desarrollo; sí para producción.
- Provisional (NO aprobada): textos legales provistos por la institución; los avisos de mensaje no incluyen el contenido, solo curso y enlace al campus.

### DP-16 Ciclo de vida de datos y autogestión de cuenta
- Pendiente: efectos de desactivar un alumno; baja de inscripción; eliminación de cursos, módulos, lecciones y cuestionarios con progreso o intentos; edición de un cuestionario ya rendido; si alumno y docente editan sus propios datos (§04 Alumnos, Cursos).
- Impacto: RF-ALU-02, RF-ALU-03, RF-ALU-04, RF-CUR-02, RF-CUR-05, RF-EVA-06, RF-CER-05.
- Bloquea: sí (estrategia de eliminación en el modelo de datos).
- Provisional (NO aprobada): desactivar conserva progreso, intentos y certificados, que siguen validables; sin baja de inscripción en Fase 1; no se permite eliminar contenido o cuestionarios con progreso o intentos registrados; un cuestionario con intentos no admite cambios en preguntas; el usuario solo gestiona su contraseña y 2FA.

### DP-17 Reglas de evaluación
- Pendiente: ubicación del cuestionario, una o varias respuestas correctas en opción múltiple, nota que cuenta con varios intentos, información mostrada tras corregir, tratamiento del envío fuera de tiempo (§04 Evaluaciones).
- Impacto: RF-EVA-01 a RF-EVA-05, DP-06.
- Bloquea: sí (aprobación del curso).
- Provisional (NO aprobada): cuestionario como elemento de un módulo; opción múltiple con una sola correcta; cuenta el mejor intento; tras corregir se muestra nota y resultado, sin respuestas correctas; al vencer el tiempo se corrige lo respondido hasta el vencimiento.

## Ampliación del responsable (28/11/2026)

Ver `ampliacion-fase-1.md`.

- **DP-03 reemplazada:** la alternativa "sin registro público" (aprobada como provisional en ADR 0007) queda sustituida por registro público con verificación de correo y antiautomatización (RF-REG). Sigue pendiente la modalidad comercial de §13 (venta individual futura), fuera de Fase 1 por §12.
- **DP-02:** los programas pasan a Fase 1 (RF-PRO); cohortes siguen fuera.
- **DP-11:** el filtro por área temática queda aprobado por la ampliación (RF-ARE-02).

| ID | Tema | Bloquea | Decisión bloqueada |
|---|---|---|---|
| DP-18 | Programas académicos | Sí | Modelo de programas e inscripción a programa |
| DP-19 | Solicitudes de inscripción | Sí | Circuito de aprobación y formulario |
| DP-20 | Registro público | No (desarrollo) / Sí (producción) | Habilitar el registro en producción |
| DP-21 | Contenido institucional y publicaciones | No | Campos y almacenamiento público de imágenes |
| DP-22 | Historial académico | No | Estados y exportación |
| DP-23 | Confirmación institucional de datos relevados de Cliclex | No (desarrollo) / Sí (producción) | Publicación de cualquier dato institucional |

### DP-18 Programas académicos
- Pendiente: si "curso" y "seminario" son programas de un solo curso o un atributo del curso; si un curso puede integrar varios programas; si los cursos sin programa siguen en el catálogo y en "Cursos y seminarios"; campos de la ficha (duración, carga horaria, modalidad, requisitos, título); cuántas áreas temáticas por oferta; efecto de agregar cursos a un programa con inscriptos; despublicar un programa con inscriptos; regla de programa completado; si existe certificado de programa.
- Provisional (adoptada como provisional por ADR 0008): curso y seminario son programas que pueden agrupar uno o más cursos; un curso puede integrar varios programas; los cursos sin programa siguen en el catálogo; una o más áreas por oferta; los cursos agregados después no inscriben automáticamente; despublicar conserva inscripciones; programa completado = todos sus cursos aprobados; sin certificado de programa.

### DP-19 Solicitudes de inscripción
- Pendiente: quién aprueba (solo ADM o también DOC del curso); si se exige cuenta; datos del formulario; motivo de rechazo; nueva solicitud tras rechazo; cancelación por el alumno; fechas de apertura y cierre; cupos; aviso al ADM de solicitudes nuevas; si se muestra información de aranceles.
- Provisional (adoptada como provisional por ADR 0008): aprueba solo ADM; se exige cuenta con correo verificado; formulario sin campos adicionales a los de la cuenta hasta que la institución los defina; motivo de rechazo opcional, incluido en el correo; nueva solicitud permitida tras rechazo; el alumno puede cancelar una pendiente; apertura y cierre manuales sin fechas ni cupos; aviso al ADM como contador en el panel, sin correo; sin información de aranceles.

### DP-20 Registro público
- Pendiente: datos obligatorios del registro (relación con datos del certificado, DP-06); proveedor de captcha (ADR 0007); vencimiento del enlace de verificación; tratamiento de cuentas nunca verificadas.
- Provisional (adoptada como provisional por ADR 0008): nombre, apellido, correo, contraseña y aceptación de la política de privacidad; vencimiento según configuración de Supabase Auth; cuentas no verificadas se conservan sin acceso.

### DP-21 Contenido institucional y publicaciones
- Pendiente: campos de autoridades (foto, reseña) y convenios (logo, vigencia, documento); si DOC escribe publicaciones; autores, imagen, adjuntos y etiquetas de publicaciones; texto de certificaciones; almacenamiento público de imágenes institucionales frente al acceso privado de Propuesta §08 (decisión de `architect`).
- Provisional (adoptada como provisional por ADR 0008): autoridad con nombre, cargo, foto y reseña; convenio con contraparte, alcance, logo y confirmación institucional; solo ADM publica; publicación con imagen destacada, sin adjuntos ni etiquetas; imágenes institucionales en almacenamiento de lectura pública separado de los materiales de cursos.

### DP-22 Historial académico
- Pendiente: estados de curso y programa (inscripto, en curso, aprobado, completado); si DOC ve más que sus cursos; exportación o constancia descargable.
- Provisional (adoptada como provisional por ADR 0008): estados "en curso" y "aprobado" por curso (DP-06) y por programa (DP-18); DOC solo sus cursos; sin exportación.

### DP-23 Confirmación institucional de datos relevados de Cliclex
- Pendiente: confirmación por Laboratorio Cliclex ONG de los datos de `docs/plan-de-desarrollo/relevamiento-cliclex.md`: los seis ejes como áreas temáticas, cada alianza y su alcance real, la Diplomatura Iberoamericana en Ciberdelincuencia y Nuevas Tecnologías y su ficha, autoridades (nombres y cargos), noticias a migrar, y logotipo en formato vectorial (relacionado con DP-01).
- Bloquea: no para desarrollo (seeds identificados como prueba); sí para publicar en producción.
- Provisional (NO aprobada): ninguna carga como dato real; solo seeds de desarrollo identificados como tales (CLAUDE.md §8).

## Preguntas de `architect` (ADR 0009, `docs/arquitectura/modelo-de-datos.md`)

| ID | Tema | Bloquea | Estado |
|---|---|---|---|
| DP-24 | Curso o programa en varias áreas temáticas | Sí (esquema) | Conflicto entre DP-18 adoptada y el modelo |
| DP-25 | Inscripción automática al agregar un curso a un programa | Sí (función de alta) | Conflicto entre DP-18 adoptada y el modelo |
| DP-26 | Cancelación de inscripciones a programas y a cursos | Sí (estados) | Ajusta DP-16 |
| DP-27 | Motivo y correo de rechazo; cancelación de solicitud por el alumno | No | Cubierto por DP-19 adoptada; requiere columna y estado |
| DP-28 | Nota global del curso | No | Nueva |
| DP-29 | Consentimiento Ley 25.326 en el registro | No (desarrollo) / Sí (producción) | Cubierto por DP-20 adoptada; textos según DP-15 |

### DP-24 Curso o programa en varias áreas temáticas
- Pendiente: la alternativa adoptada de DP-18 admite una o más áreas por oferta (RF-ARE-01); el modelo define un área principal opcional (`subject_area_id`) y deja N-M a confirmar.
- Provisional (NO aprobada): se mantiene lo adoptado en ADR 0008 (una o más áreas por curso y por programa), lo que requiere las tablas N-M que el modelo ya prevé como ampliación aditiva. Si el director prefiere un área única en Fase 1, debe dejarlo registrado como cambio de DP-18.

### DP-25 Inscripción automática al agregar un curso a un programa
- Pendiente: la alternativa adoptada de DP-18 dice que los cursos agregados después no inscriben automáticamente; el modelo propone crear en la misma transacción las inscripciones faltantes de los inscriptos al programa.
- Provisional (NO aprobada): se mantiene lo adoptado en ADR 0008, sin inscripción automática. ADM puede inscribir manualmente a los alumnos del programa al curso nuevo (RF-ALU-03, con la función de alta idempotente). Quitar un curso del programa no cancela inscripciones (coincide con el modelo).

### DP-26 Cancelación de inscripciones a programas y a cursos
- Pendiente: DP-16 adoptada dice "sin baja de inscripción en Fase 1"; el modelo prevé el estado `cancelled` en inscripciones a cursos y a programas, para revertir errores sin borrar historial. Tampoco se define si cancelar la inscripción a un programa cancela las de sus cursos.
- Provisional (NO aprobada): solo ADM cancela una inscripción (curso o programa) para corregir errores, con registro en RF-ADM-05 y conservación de progreso, intentos y certificados; el alumno no se da de baja; cancelar un programa no cancela las inscripciones a sus cursos; la entrada cancelada figura en el historial como "baja" (RF-HIS-01). Despublicar un programa conserva las inscripciones (DP-18).

### DP-27 Motivo y correo de rechazo; cancelación de solicitud
- Pendiente: el modelo marca motivo y correo de rechazo como fuera de la ampliación. Están incluidos: RF-SOL-06 (correo de rechazo) y DP-19 adoptada (motivo opcional incluido en el correo; el alumno puede cancelar una solicitud pendiente). El modelo no tiene columna de motivo ni estado de solicitud cancelada.
- Provisional (NO aprobada): se mantiene lo adoptado. Requiere `review_note` nulable y un estado de solicitud cancelada por el alumno (cambios aditivos, a cargo de `architect` y `backend-security`).

### DP-28 Nota global del curso
- Pendiente: DP-06 aprueba el curso por cuestionarios, sin promedio; ni la propuesta ni la ampliación definen una nota final del curso para el historial o el certificado.
- Provisional (NO aprobada): sin nota global; el historial muestra la nota que cuenta de cada cuestionario (DP-17) y el estado del curso; el certificado no muestra nota.

### DP-29 Consentimiento Ley 25.326 en el registro
- Pendiente: el modelo lo deja condicionado a los textos legales; RF-REG-01 y DP-20 adoptada ya exigen aceptar la política de privacidad y guardar la fecha.
- Provisional (NO aprobada): casilla obligatoria de aceptación con fecha guardada (`privacy_accepted_at`) desde Fase 1. En desarrollo enlaza a un texto identificado como provisional; el registro público no se habilita en producción sin el texto legal de la institución (DP-15).
