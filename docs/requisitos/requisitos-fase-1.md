# Requisitos de Fase 1

Fuente: `docs/Propuesta.pdf` v1.1 ("Propuesta §NN"). Complemento: `docs/plan-de-desarrollo/instrucciones-del-director.md` ("Director"). Referencias cruzadas: `definiciones-pendientes.md` (DP-NN), `discrepancias.md` (D-NN), `roles-y-permisos.md`.

Convenciones:
- Perfiles: ANON (visitante), ALU (alumno), DOC (docente), ADM (administrador).
- "Inscripto" = alumno activo con inscripción vigente al curso.
- Un criterio marcado "[DP-NN]" o "[D-NN]" no es verificable hasta resolver esa definición.
- Todo control de acceso de esta lista se verifica en servidor y en RLS (RNF-SEG-01) con al menos un caso permitido y uno denegado por perfil (CLAUDE.md §10).

---

## 1. Sitio público y catálogo (RF-CAT)

### RF-CAT-01 Página principal institucional
- Ref: Propuesta §04 (Sitio público), §03; Director "Fase 1 · Sitio público".
- Criterios:
  - Accesible por ANON sin sesión.
  - Presenta a la academia y enlaza al catálogo, instructores, preguntas frecuentes y contacto.
  - No muestra métricas, testimonios ni datos ficticios (CLAUDE.md §8).

### RF-CAT-02 Catálogo de cursos
- Ref: Propuesta §04 (Sitio público).
- Criterios:
  - Lista solo cursos en estado publicado; un curso en borrador no aparece para ningún visitante.
  - Listado paginado.
  - Estado vacío visible cuando no hay cursos publicados.

### RF-CAT-03 Búsqueda en el catálogo
- Ref: Propuesta §04 (Sitio público: "catálogo de cursos con búsqueda").
- Criterios:
  - Buscar por texto contenido en el título de un curso publicado lo devuelve en los resultados.
  - Una búsqueda sin coincidencias muestra estado sin resultados.
  - Una búsqueda nunca devuelve cursos en borrador.
  - Campos alcanzados por la búsqueda además del título: [DP-11].

### RF-CAT-04 Filtros del catálogo
- Ref: Propuesta §04 (Sitio público: "con búsqueda y filtros").
- Criterios:
  - Aplicar un filtro reduce el listado a los cursos que cumplen el criterio; quitarlo restaura el listado.
  - Filtros combinables con la búsqueda.
  - Criterios de filtrado: [DP-11].

### RF-CAT-05 Ficha de curso
- Ref: Propuesta §04 (Sitio público: "ficha de cada curso").
- Criterios:
  - Accesible por ANON para cursos publicados; un curso en borrador responde como inexistente.
  - Muestra los docentes asignados con enlace a su perfil público.
  - No expone videos, materiales, cuestionarios ni enlaces de clase en vivo (Propuesta §04, Cursos: "acceso restringido a alumnos inscriptos").
  - Contenido mínimo de la ficha (descripción, temario, carga horaria, etc.): [DP-02], [DP-06].

### RF-CAT-06 Instructores
- Ref: Propuesta §04 (Sitio público: "instructores"), §03; Director "perfiles de instructores".
- Criterios:
  - Listado público de docentes con perfil y página de detalle por docente.
  - La página de un docente muestra sus cursos publicados.
  - No expone correo ni datos personales no destinados a publicación (Propuesta §09, Ley 25.326).

### RF-CAT-07 Preguntas frecuentes
- Ref: Propuesta §04 (Sitio público).
- Criterios:
  - Página pública con preguntas y respuestas.
  - Origen y forma de edición del contenido: [DP-12].

### RF-CAT-08 Contacto
- Ref: Propuesta §04 (Sitio público).
- Criterios:
  - Página pública de contacto.
  - Si incluye formulario: validación en servidor, protección contra automatización (Propuesta §09) y confirmación al enviar. Formulario o datos de contacto, y destino de los mensajes: [DP-12].

### RF-CAT-09 Estructura preparada para buscadores
- Ref: Propuesta §04 (Sitio público: "estructura preparada para buscadores").
- Criterios:
  - Cada página pública tiene título y meta descripción propios y URL legible.
  - Las páginas del campus y de la administración no son indexables.

---

## 2. Campus del alumno (RF-CAM)

### RF-CAM-01 Panel personal
- Ref: Propuesta §04 (Campus: "panel con sus cursos y su progreso"); Director "Fase 1 · Campus".
- Criterios:
  - Muestra solo los cursos en los que el alumno está inscripto, con su porcentaje de avance.
  - Indica por curso la próxima lección o actividad pendiente (Director: "qué estudia, dónde quedó y cuál es su siguiente actividad").
  - Estado vacío si no tiene inscripciones.

### RF-CAM-02 Navegación por módulos y lecciones
- Ref: Propuesta §04 (Campus).
- Criterios:
  - El curso muestra sus módulos y lecciones publicados en el orden definido en la edición.
  - Un alumno no inscripto que accede por URL directa a una lección recibe denegación, sin revelar el contenido.

### RF-CAM-03 Materiales descargables
- Ref: Propuesta §04 (Campus: "materiales descargables"); §09 ("enlaces firmados y temporales").
- Criterios:
  - El inscripto descarga los materiales de la lección.
  - La descarga usa un enlace firmado con vencimiento; vencido, el enlace deja de funcionar.
  - Un no inscripto no obtiene enlace válido, ni siquiera conociendo la ruta del archivo.

### RF-CAM-04 Avance por lección
- Ref: Propuesta §04 (Campus: "avance por lección").
- Criterios:
  - Una lección completada queda registrada para ese alumno y persiste entre sesiones.
  - El porcentaje del curso se recalcula al completar una lección.
  - Regla que determina "lección completada" (manual, porcentaje de video, etc.): [DP-10].

### RF-CAM-05 Retomar desde donde dejó
- Ref: Propuesta §04 (Campus: "retomar desde donde dejó"); Director.
- Criterios:
  - Desde el panel o el curso, la acción "continuar" abre la última lección visitada o la siguiente no completada.
  - El dato persiste entre dispositivos para la misma cuenta.

### RF-CAM-06 Acceso a cuestionarios
- Ref: Propuesta §04 (Campus: "acceso a cuestionarios").
- Criterios:
  - El inscripto ve los cuestionarios publicados del curso con su estado (sin intentar, intentos usados, aprobado, no aprobado).
  - Un no inscripto no puede ver ni rendir cuestionarios.

### RF-CAM-07 Acceso a certificados propios
- Ref: Propuesta §04 (Campus: "acceso a ... certificados"), §07 (Alumno: "certificados propios").
- Criterios:
  - El alumno ve sus certificados emitidos con su código de validación.
  - Un alumno no puede ver certificados de otro alumno desde el campus (prueba IDOR).
  - Formato de entrega (PDF descargable u otro): [DP-06].

---

## 3. Video y clases en vivo (RF-VID)

### RF-VID-01 Alojamiento en Bunny Stream con calidad adaptable
- Ref: Propuesta §04 (Video), §08 (Video).
- Criterios:
  - Un video cargado en una lección se aloja en Bunny Stream y se reproduce con calidad adaptable.
  - Estados visibles de procesamiento y error del video para quien lo carga.
  - Requiere cuenta de Bunny Stream de la institución (Propuesta §11) [DP-05].

### RF-VID-02 Reproducción protegida
- Ref: Propuesta §04 ("protegidos para que no se compartan fuera del campus"), §08 ("enlaces firmados"), §09; Director "Video".
- Criterios:
  - El reproductor recibe un enlace firmado con vencimiento, generado en servidor solo para inscriptos, docentes asignados y ADM.
  - Un enlace vencido o reutilizado fuera de su validez no reproduce.
  - Un no inscripto no obtiene enlace de reproducción.
  - Alcance de la protección (sin DRM salvo aprobación): [D-12].

### RF-VID-03 Carga de video en una lección
- Ref: Propuesta §04 (Cursos: "carga de videos"; Docentes: "gestiona el contenido").
- Criterios:
  - ADM y DOC asignado al curso pueden asociar un video a una lección.
  - Un DOC no asignado recibe denegación en servidor y RLS.

### RF-VID-04 Enlace a clase en vivo
- Ref: Propuesta §04 (Video: "enlace a la clase en vivo de Zoom o Meet dentro del curso"), §12 (Transmisión).
- Criterios:
  - ADM o DOC asignado publica un enlace de videoconferencia en el curso.
  - Solo inscriptos, DOC asignados y ADM ven el enlace.
  - La plataforma no transmite, no incluye calendario ni control de asistencia (Propuesta §12).
  - Validación del dominio del enlace (solo Zoom/Meet u otra): [DP-07].

### RF-VID-05 Grabación publicada como lección
- Ref: Propuesta §04 ("publicación posterior de la grabación como lección"), §12; Director.
- Criterios:
  - ADM o DOC asignado crea una lección nueva con la grabación cargada en Bunny Stream.
  - La lección se comporta como cualquier lección de video (RF-VID-01, RF-VID-02, RF-CAM-04).

---

## 4. Cursos y materiales (RF-CUR)

### RF-CUR-01 Creación y edición de cursos
- Ref: Propuesta §04 (Cursos), §07 (Administrador académico: "cursos").
- Criterios:
  - ADM crea y edita cursos.
  - DOC edita los cursos que tiene asignados; no edita cursos no asignados.
  - Si DOC puede crear cursos: [D-09].
  - Todo cambio se valida en servidor con esquema tipado.

### RF-CUR-02 Módulos y lecciones
- Ref: Propuesta §04 (Cursos: "con módulos y lecciones").
- Criterios:
  - Crear, editar y ordenar módulos dentro de un curso y lecciones dentro de un módulo.
  - El orden definido se refleja en el campus (RF-CAM-02).
  - Comportamiento de eliminación con progreso existente: [DP-16].

### RF-CUR-03 Carga de materiales
- Ref: Propuesta §04 (Cursos: "videos, PDF, presentaciones, imágenes y enlaces"), §08 (Archivos: Supabase Storage con acceso privado); Director "documentos".
- Criterios:
  - Se aceptan PDF, presentaciones, imágenes y enlaces externos asociados a una lección.
  - Los archivos se guardan en almacenamiento privado; no existe URL pública permanente.
  - Tipo y tamaño de archivo se validan en servidor; un tipo no permitido se rechaza con mensaje claro.
  - Inclusión de "documentos" (texto/planilla) y audio: [D-02]. Límite de tamaño: [DP-05].

### RF-CUR-04 Estados borrador y publicado
- Ref: Propuesta §04 (Cursos: "estados de borrador y publicado").
- Criterios:
  - Un curso en borrador no aparece en el catálogo ni en el campus de los alumnos.
  - Al pasar a publicado aparece en catálogo y en el campus de los inscriptos.
  - Quién puede publicar (ADM, DOC asignado): [D-09].

### RF-CUR-05 Acceso restringido a inscriptos
- Ref: Propuesta §04 (Cursos: "acceso restringido a alumnos inscriptos"), §07, §09; Director "Seguridad".
- Criterios:
  - Lecciones, materiales, videos, cuestionarios y enlace en vivo solo accesibles para inscriptos activos, DOC asignados y ADM.
  - Verificado en servidor y en RLS, incluido acceso directo por URL o API con sesión de un alumno no inscripto (debe denegarse).
  - Alumno desactivado: [DP-16].

---

## 5. Alumnos (RF-ALU)

### RF-ALU-01 Alta de alumnos
- Ref: Propuesta §04 (Alumnos: "alta"), §07 (Administrador académico: "alumnos").
- Criterios:
  - ADM da de alta un alumno con correo único; un correo duplicado se rechaza.
  - El alumno recibe correo para acceder o definir contraseña (RF-COM-01).
  - Datos obligatorios del alumno: [DP-06] (datos a validar en el certificado). Registro autónomo: [D-06].

### RF-ALU-02 Edición de alumnos
- Ref: Propuesta §04 (Alumnos: "edición").
- Criterios:
  - ADM edita los datos del alumno; el cambio queda en el registro de acciones administrativas (RF-ADM-05).
  - Si el alumno puede editar sus propios datos: no especificado [DP-16].

### RF-ALU-03 Inscripción manual a cursos
- Ref: Propuesta §04 (Alumnos: "inscripción manual a cursos"), §13 (Modalidad de acceso).
- Criterios:
  - ADM inscribe un alumno a un curso; el curso aparece en su panel.
  - Una segunda inscripción del mismo alumno al mismo curso se rechaza o no genera duplicado.
  - Se envía el correo de inscripción (RF-COM-03).
  - Baja de inscripción: no especificada [DP-16].

### RF-ALU-04 Activación y desactivación
- Ref: Propuesta §04 (Alumnos: "activación y desactivación").
- Criterios:
  - ADM desactiva y reactiva un alumno; ambas acciones quedan registradas (RF-ADM-05).
  - Un alumno desactivado no puede acceder al campus.
  - Efecto sobre progreso, certificados emitidos y validación pública: [DP-16].

### RF-ALU-05 Consulta del progreso de cada alumno
- Ref: Propuesta §04 (Alumnos: "consulta del progreso de cada alumno").
- Criterios:
  - ADM ve, por alumno y curso, lecciones completadas, porcentaje, intentos y resultados de cuestionarios y certificado emitido.
  - Si DOC ve el progreso de los alumnos de sus cursos: [D-09].

---

## 6. Docentes (RF-DOC)

### RF-DOC-01 Perfil del docente
- Ref: Propuesta §04 (Docentes: "perfil del docente"), §03 (Sitio público: instructores).
- Criterios:
  - El perfil contiene los datos que se publican en RF-CAT-06.
  - Quién edita el perfil (ADM, el propio docente o ambos): [DP-12].

### RF-DOC-02 Asignación a cursos
- Ref: Propuesta §04 (Docentes: "asignación a cursos").
- Criterios:
  - ADM asigna y quita docentes de un curso; la acción queda registrada.
  - Un curso puede tener uno o más docentes: [DP-02].

### RF-DOC-03 Gestión del contenido de cursos asignados
- Ref: Propuesta §04 (Docentes: "gestiona el contenido de los cursos que tiene asignados"), §07 (Docente); Director "acceso limitado a sus responsabilidades".
- Criterios:
  - DOC crea y edita módulos, lecciones, materiales, videos, enlaces en vivo y cuestionarios solo en cursos asignados.
  - Intento sobre un curso no asignado: denegado en servidor y RLS.
  - Al quitar la asignación, el DOC pierde el acceso de inmediato.

### RF-DOC-04 Respuesta a consultas
- Ref: Propuesta §04 (Docentes; Mensajería).
- Criterios: ver RF-MSJ-02.

---

## 7. Evaluaciones (RF-EVA)

### RF-EVA-01 Cuestionarios con opción múltiple y verdadero/falso
- Ref: Propuesta §04 (Evaluaciones), §07 (Docente: "evaluaciones").
- Criterios:
  - ADM o DOC asignado crea un cuestionario en un curso con preguntas de opción múltiple y verdadero/falso, indicando las respuestas correctas.
  - Las respuestas correctas nunca se envían al navegador del alumno antes de corregir.
  - Ubicación del cuestionario (curso, módulo o lección) y si la opción múltiple admite varias correctas: [DP-17].

### RF-EVA-02 Corrección automática
- Ref: Propuesta §04 (Evaluaciones: "corrección automática").
- Criterios:
  - Al enviar un intento, la nota se calcula en servidor y se muestra al alumno.
  - La nota no puede alterarse desde el cliente.
  - Qué ve el alumno tras corregir (solo nota o también respuestas correctas): [DP-17].

### RF-EVA-03 Cantidad de intentos
- Ref: Propuesta §04 (Evaluaciones: "cantidad de intentos"); Director "intentos configurables".
- Criterios:
  - El cuestionario define un máximo de intentos.
  - Alcanzado el máximo, el servidor rechaza un intento nuevo, incluso con solicitudes concurrentes.

### RF-EVA-04 Tiempo límite
- Ref: Propuesta §04 (Evaluaciones: "tiempo límite").
- Criterios:
  - El tiempo se controla en servidor desde el inicio del intento.
  - Un envío posterior al límite no se acepta como en término; regla de cierre (corregir lo respondido o anular): [DP-17].

### RF-EVA-05 Nota mínima de aprobación
- Ref: Propuesta §04 (Evaluaciones: "nota mínima de aprobación").
- Criterios:
  - Un intento con nota mayor o igual a la mínima queda aprobado; menor, no aprobado.
  - Nota que cuenta con varios intentos (mejor, última): [DP-17].

### RF-EVA-06 Registro consistente de intentos y resultados
- Ref: Director "Evaluaciones: registro consistente de intentos y resultados"; Propuesta §04.
- Criterios:
  - Cada intento guarda alumno, cuestionario, inicio, envío, respuestas y nota.
  - Un intento enviado no se modifica.
  - Edición de un cuestionario con intentos existentes no altera resultados ya registrados: [DP-16].

---

## 8. Certificados (RF-CER)

### RF-CER-01 Modelo único institucional
- Ref: Propuesta §04 (Certificados: "un modelo de certificado con la identidad de la academia").
- Criterios:
  - Existe un único modelo aplicado a todos los cursos.
  - Datos impresos en el certificado: [DP-06]. Identidad: [DP-01].

### RF-CER-02 Emisión automática al aprobar el curso
- Ref: Propuesta §04 (Certificados: "emisión automática al aprobar el curso").
- Criterios:
  - Cuando el alumno cumple la condición de aprobación, el certificado se emite sin intervención manual.
  - Condición de aprobación del curso: [DP-06] (bloqueante).

### RF-CER-03 Sin duplicados
- Ref: Director "Certificados: sin duplicados por una misma aprobación".
- Criterios:
  - Una misma aprobación genera exactamente un certificado, incluso ante eventos repetidos o concurrentes.

### RF-CER-04 Código único
- Ref: Propuesta §04 (Certificados: "código único").
- Criterios:
  - Cada certificado tiene un código único no secuencial ni adivinable.

### RF-CER-05 Página pública de validación
- Ref: Propuesta §04 (Certificados: "página pública de validación"); §02 ("certificados verificables").
- Criterios:
  - ANON ingresa un código válido y ve los datos del certificado definidos en [DP-06].
  - Un código inexistente muestra "no encontrado" sin revelar información adicional.
  - Protección contra enumeración masiva de códigos (límite de solicitudes).
  - Estado de un certificado de alumno desactivado: [DP-16].

---

## 9. Mensajería interna (RF-MSJ)

### RF-MSJ-01 Consulta privada desde curso o lección
- Ref: Propuesta §04 (Mensajería: "el alumno escribe desde el curso o la lección").
- Criterios:
  - El inscripto inicia una consulta desde un curso o una lección; queda vinculada a ese curso y, si corresponde, a la lección.
  - Un alumno no puede escribir sobre un curso en el que no está inscripto.
  - Destinatario cuando el curso tiene varios docentes: [DP-12].

### RF-MSJ-02 Respuesta del docente desde su panel
- Ref: Propuesta §04 (Mensajería: "el docente responde desde su panel").
- Criterios:
  - DOC ve y responde las consultas de sus cursos asignados.
  - DOC no ve consultas de cursos no asignados (servidor y RLS).

### RF-MSJ-03 Aviso por correo de mensaje nuevo
- Ref: Propuesta §04 (Mensajería: "ambos reciben aviso por correo").
- Criterios:
  - Cada mensaje nuevo dispara un correo al destinatario.
  - El correo no incluye el contenido completo del mensaje si eso expone datos sensibles: [DP-15].

### RF-MSJ-04 Historial de conversaciones
- Ref: Propuesta §04 (Mensajería: "historial de conversaciones").
- Criterios:
  - Cada participante ve el historial completo de sus conversaciones, ordenado y paginado.
  - Un usuario no participante no puede leer la conversación (prueba IDOR).

### RF-MSJ-05 Bandeja de mensajes sin leer
- Ref: Propuesta §04 (Mensajería: "bandeja de mensajes sin leer").
- Criterios:
  - El usuario ve la cantidad y la lista de conversaciones con mensajes no leídos.
  - Al abrir la conversación, sus mensajes pasan a leídos para ese usuario.

### RF-MSJ-06 Mensajes del administrador
- Ref: Propuesta §04 (Mensajería: "el administrador puede escribir a cualquier usuario").
- Criterios:
  - ADM inicia una conversación con cualquier alumno o docente.
  - El destinatario recibe aviso por correo (RF-MSJ-03).
  - Si el destinatario puede responder y si ADM puede leer conversaciones alumno-docente: [D-13].

### RF-MSJ-07 Límites de Fase 1
- Ref: Propuesta §04 (Mensajería, columna Fase 2).
- Criterios: sin chat en tiempo real, sin adjuntos y sin mensajes grupales.

---

## 10. Comunicaciones (RF-COM)

### RF-COM-01 Correo de registro
- Ref: Propuesta §04 (Comunicación: "registro").
- Criterios: al crear una cuenta (alta por ADM o registro autónomo [D-06]) se envía un correo al usuario.

### RF-COM-02 Recuperación de contraseña
- Ref: Propuesta §04 (Comunicación), §08 (Autenticación: "recuperación de cuenta").
- Criterios:
  - El usuario solicita recuperación y recibe un enlace de un solo uso con vencimiento.
  - La respuesta es la misma exista o no el correo (no revela cuentas).
  - Sujeto a límite de intentos (RNF-SEG-03).

### RF-COM-03 Correo de inscripción a un curso
- Ref: Propuesta §04 (Comunicación: "inscripción a un curso").
- Criterios: al inscribir a un alumno se envía un correo que identifica el curso.

### RF-COM-04 Correo de certificado emitido
- Ref: Propuesta §04 (Comunicación: "certificado emitido").
- Criterios: al emitirse un certificado se envía un único correo con el acceso al certificado y su código.

Proveedor de correo: [DP-14]. Remitente y dominio: [DP-01], Propuesta §11.

---

## 11. Reportes (RF-REP)

### RF-REP-01 Progreso por alumno
- Ref: Propuesta §04 (Reportes).
- Criterios: ADM consulta, para un alumno, su avance y resultados en cada curso inscripto (coincide con RF-ALU-05).

### RF-REP-02 Progreso por curso
- Ref: Propuesta §04 (Reportes).
- Criterios: ADM consulta, para un curso, el avance de cada inscripto; listado paginado.

### RF-REP-03 Inscriptos por curso
- Ref: Propuesta §04 (Reportes: "cantidad de alumnos inscriptos").
- Criterios: el número coincide con las inscripciones registradas del curso.

### RF-REP-04 Alumnos que completaron cada curso
- Ref: Propuesta §04 (Reportes: "que completaron cada curso"); Director "egresados".
- Criterios: el número coincide con la regla de "completado" definida en [D-10].

Acceso de DOC a reportes de sus cursos: [D-09]. Sin exportación a Excel (Propuesta §04, Fase 2).

---

## 12. Perfiles y administración (RF-ADM)

### RF-ADM-01 Tres perfiles
- Ref: Propuesta §04 (Perfiles), §07; Director "Perfiles".
- Criterios:
  - Existen exactamente los perfiles administrador, docente y alumno; administrador unifica superadministrador y administrador académico.
  - No existen coordinador ni tutor en Fase 1.

### RF-ADM-02 Autenticación
- Ref: Propuesta §08 (Autenticación: "registro, inicio de sesión, recuperación de cuenta y doble factor"), §09.
- Criterios:
  - Inicio y cierre de sesión con correo y contraseña.
  - Cada perfil, al iniciar sesión, llega a su entorno; un perfil que accede a un entorno ajeno recibe denegación en servidor.
  - Registro autónomo: [D-06]. 2FA: RNF-SEG-02.

### RF-ADM-03 Gestión de usuarios
- Ref: Propuesta §07 (Superadministrador: "usuarios, roles"; Administrador académico: "docentes"); Director "gestión de usuarios y académica".
- Criterios:
  - ADM crea docentes y otros administradores y asigna el perfil.
  - Un usuario no puede cambiar su propio perfil.
  - Todo cambio de perfil queda en el registro de acciones administrativas.

### RF-ADM-04 Panel con indicadores generales
- Ref: Propuesta §04 (Perfiles: "panel de administración con indicadores generales").
- Criterios:
  - Indicadores calculados desde datos reales; sin valores de ejemplo.
  - Indicadores incluidos: [DP-13].

### RF-ADM-05 Registro de acciones administrativas
- Ref: Propuesta §04 (Perfiles), §09 (Operación); CLAUDE.md §4.
- Criterios:
  - Se registran como mínimo: alta, edición, activación y desactivación de usuarios; cambios de perfil; inscripciones; asignación de docentes; cambios de estado de cursos.
  - Cada registro guarda autor, acción, entidad afectada y fecha.
  - El registro no puede editarse ni borrarse desde la aplicación; solo ADM lo consulta.

---

## 13. Requisitos no funcionales aplicables a Fase 1

### Seguridad (Propuesta §09)

| ID | Requisito | Ref | Criterios de aceptación |
|---|---|---|---|
| RNF-SEG-01 | Control de acceso por perfil en servidor y en base de datos | §07, §09; CLAUDE.md §4 | RLS habilitado en todas las tablas expuestas; cada acción de servidor verifica sesión y perfil; por perfil, al menos un caso permitido y uno denegado probados |
| RNF-SEG-02 | Doble factor obligatorio para perfiles administrativos, opcional para alumnos | §08, §09; Director "Seguridad" | ADM no accede a la administración sin 2FA configurado y verificado; el alumno puede activarlo y desactivarlo; alcance para DOC: [D-01] |
| RNF-SEG-03 | Límite de intentos y protección contra automatización en registro e inicio de sesión | §09; Director | Superado el umbral de intentos fallidos, el servidor bloquea temporalmente; existe un control antiautomatización; umbrales: decisión técnica documentada |
| RNF-SEG-04 | Cifrado en tránsito y en reposo | §09 | Todo el tráfico por HTTPS; base y almacenamiento con cifrado en reposo del proveedor documentado |
| RNF-SEG-05 | Materiales y videos restringidos mediante enlaces firmados y temporales | §08, §09; Director | Ver RF-CAM-03 y RF-VID-02 |
| RNF-SEG-06 | Credenciales en variables de entorno | §09; CLAUDE.md §4 | Ningún secreto en el repositorio; `service_role` ausente del cliente; `.env.example` sin valores |
| RNF-SEG-07 | Tratamiento de datos personales según Ley 25.326 | §09 | Textos legales, consentimiento y ejercicio de derechos: [DP-15] |
| RNF-SEG-08 | Referencia OWASP Top 10 | §09 | Revisión de seguridad documentada cubriendo inyección, XSS, CSRF, IDOR y exposición de datos |

### Operación (Propuesta §09, §06, §10)

| ID | Requisito | Ref | Criterios de aceptación |
|---|---|---|---|
| RNF-OPE-01 | Copias de seguridad automáticas y restauración probada antes del lanzamiento | §09; Director | Respaldo configurado o documentado; restauración ejecutada y registrada antes de producción |
| RNF-OPE-02 | Revisión de seguridad y permisos por perfil previa a producción | §09, §05 etapa 5 | Informe de revisión aprobado antes del despliegue |
| RNF-OPE-03 | Monitoreo de errores y disponibilidad | §09 | Errores de producción registrados y consultables; disponibilidad monitoreada. Herramienta: decisión de `architect` con aprobación (fuera del stack de CLAUDE.md §2) |
| RNF-OPE-04 | Entornos de prueba y producción separados | §06, §08 (Hosting), §10 | Existen ambos entornos con datos y credenciales separados; los datos de prueba no llegan a producción |
| RNF-OPE-05 | Documentación técnica y guía de uso | §10 | Guía de instalación, configuración y operación; guía para administradores y docentes |

### Experiencia y arquitectura (Propuesta §02, §04, §08)

| ID | Requisito | Ref | Criterios de aceptación |
|---|---|---|---|
| RNF-UX-01 | Uso desde computadoras, tablets y celulares por navegador | §02, §04, §12 | Recorridos principales verificados en mobile, tablet y desktop |
| RNF-UX-02 | Sistema visual consistente, adaptable y accesible | §08 (Interfaz); Director "Identidad visual" | Mismo sistema de diseño en los tres entornos de Fase 1; navegación por teclado y contraste verificados |
| RNF-ARQ-01 | Sistema modular único, preparado para separar servicios como laboratorios | §08 | Sin componentes de laboratorio en la aplicación de Fase 1; límites de módulo documentados por `architect` |
| RNF-ARQ-02 | Tecnologías de la propuesta | §08 | Next.js, React, TypeScript, Tailwind, Supabase (PostgreSQL, Auth, Storage), Bunny Stream, Vercel, Git/GitHub [D-11] |
