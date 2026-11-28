# Roles y permisos · Fase 1

Fuente: Propuesta §07 ("Cada perfil accede únicamente a las funciones e información necesarias para su tarea. Los permisos se validan tanto en la aplicación como en la base de datos"), §04, §09; Director "Perfiles" y "Seguridad"; CLAUDE.md §4.

## 1. Perfiles

| Perfil | Origen | Alcance en Fase 1 |
|---|---|---|
| Visitante anónimo (ANON) | Propuesta §03, §04 (sitio público, validación pública de certificados) | Solo contenido público |
| Alumno (ALU) | Propuesta §07: "su campus, cursos habilitados, materiales, actividades, progreso y certificados propios" | Cursos en los que está inscripto y datos propios |
| Docente (DOC) | Propuesta §07: "cursos asignados, clases, materiales, evaluaciones" (entregas y devoluciones son Fase 2, D-08); §04 Docentes | Cursos asignados y consultas de esos cursos |
| Administrador (ADM) | Propuesta §07: unifica superadministrador y administrador académico | Toda la plataforma de Fase 1 |

Previsión Fase 2 (no se implementan; solo se evita que el modelo de roles los impida): coordinador, tutor/asistente, superadministrador y administrador académico separados, permisos configurables (Propuesta §04 Perfiles, §07; Director "Fases 2 y 3").

## 2. Leyenda

- **Sí**: permitido sobre cualquier registro del recurso.
- **Propio**: solo registros del propio usuario.
- **Inscripto**: solo cursos con inscripción vigente y usuario activo.
- **Asignado**: solo cursos a los que el docente está asignado.
- **Publicado**: solo cursos en estado publicado.
- **No**: denegado.
- **?**: pendiente; se aplica la opción más restrictiva hasta resolver la referencia indicada.
- Columna **Servidor**: verificación obligatoria en acción de servidor, route handler o página protegida.
- Columna **RLS**: política obligatoria en la tabla. Ambas capas se exigen siempre (CLAUDE.md §4); la columna indica qué condición concreta debe expresar cada capa.

## 3. Matriz

### Sitio público y catálogo

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Curso (datos de ficha) | Ver | Publicado | Publicado | Publicado + Asignado | Sí | Filtrar por estado | Lectura pública solo de columnas de ficha de cursos publicados |
| Perfil público de docente | Ver | Sí | Sí | Sí | Sí | Solo campos públicos | Lectura pública restringida a campos publicables (vista o tabla separada) |
| Preguntas frecuentes | Ver | Sí | Sí | Sí | Sí | — | Lectura pública |
| Preguntas frecuentes | Editar | No | No | No | ? [DP-12] | Perfil ADM | Escritura solo ADM |
| Contacto | Enviar | Sí | Sí | Sí | Sí | Validación de esquema, límite de solicitudes, antiautomatización | Inserción sin lectura para ANON [DP-12] |
| Certificado (validación por código) | Consultar | Sí | Sí | Sí | Sí | Límite de solicitudes; devolver solo campos de validación | Sin lectura directa de la tabla por ANON; acceso mediante función que recibe el código |

### Autenticación y cuenta

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Sesión | Iniciar | Sí | — | — | — | Límite de intentos, antiautomatización (RNF-SEG-03) | — |
| Cuenta | Registro autónomo | ? [D-06] | — | — | — | Límite de intentos, antiautomatización | — |
| Contraseña | Recuperar | Sí | Sí | Sí | Sí | Respuesta uniforme, límite de intentos | — |
| 2FA | Configurar | — | Propio (opcional) | Propio (? [D-01]) | Propio (obligatorio) | ADM sin 2FA verificado no accede a la administración | Funciones administrativas exigen nivel de sesión con 2FA (aal2) |
| Perfil de usuario | Ver | No | Propio | Propio | Sí | — | `id = auth.uid()` o ADM |
| Perfil de usuario | Editar datos | No | ? Propio [DP-16] | ? Propio [DP-12] | Sí | Esquema; campos de perfil y estado no editables por el propio usuario | Actualización propia excluye columnas de rol y estado |

### Administración de usuarios

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Alumno | Alta / edición | No | No | No | Sí | Perfil ADM; registro de acción | Escritura solo ADM |
| Alumno | Activar / desactivar | No | No | No | Sí | Perfil ADM; registro de acción | Escritura solo ADM; usuario inactivo sin acceso a datos de campus |
| Docente / administrador | Alta / edición | No | No | No | Sí | Perfil ADM; registro de acción | Escritura solo ADM |
| Perfil (rol) de un usuario | Cambiar | No | No | No | Sí, excepto el propio | Perfil ADM; impedir auto-cambio; registro de acción | Columna de rol no actualizable salvo por ADM |
| Inscripción | Crear / ver | No | Ver propias | Ver de cursos Asignado ? [D-09] | Sí | Perfil ADM para crear; evitar duplicado | Restricción única alumno-curso; lectura propia, ADM y DOC según D-09 |
| Asignación docente-curso | Crear / quitar | No | No | Ver propias | Sí | Perfil ADM; registro de acción | Escritura solo ADM |

### Cursos y contenido

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Curso | Crear | No | No | ? [D-09] | Sí | Perfil | Inserción ADM (DOC según D-09) |
| Curso | Editar datos | No | No | Asignado | Sí | Perfil y asignación | Actualización ADM o DOC asignado |
| Curso | Cambiar estado borrador/publicado | No | No | ? Asignado [D-09] | Sí | Perfil y asignación; registro de acción | Según D-09 |
| Módulo / lección | Crear / editar / ordenar | No | No | Asignado | Sí | Perfil y asignación | Escritura ADM o DOC asignado al curso padre |
| Módulo / lección | Ver | No | Inscripto + Publicado | Asignado | Sí | Inscripción vigente y alumno activo | Lectura según inscripción, asignación o ADM |
| Material (archivo) | Subir / reemplazar | No | No | Asignado | Sí | Tipo y tamaño; perfil y asignación | Políticas de Storage por curso: escritura ADM o DOC asignado |
| Material (archivo) | Descargar | No | Inscripto | Asignado | Sí | Genera enlace firmado temporal solo si corresponde | Bucket privado; lectura según inscripción, asignación o ADM |
| Video de lección | Cargar | No | No | Asignado | Sí | Credenciales de Bunny solo en servidor | Escritura de referencia ADM o DOC asignado |
| Video de lección | Reproducir | No | Inscripto | Asignado | Sí | Firma del enlace en servidor, con vencimiento | Lectura de la referencia según inscripción, asignación o ADM |
| Enlace de clase en vivo | Publicar / editar | No | No | Asignado | Sí | Validación de URL [DP-07] | Escritura ADM o DOC asignado |
| Enlace de clase en vivo | Ver | No | Inscripto | Asignado | Sí | — | Lectura según inscripción, asignación o ADM |

### Progreso, evaluaciones y certificados

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Progreso de lección | Registrar | No | Propio + Inscripto | No | No | Inscripción vigente | Inserción solo `alumno = auth.uid()` con inscripción |
| Progreso | Ver | No | Propio | ? Asignado [D-09] | Sí | — | Lectura propia, ADM, DOC según D-09 |
| Cuestionario y preguntas | Crear / editar | No | No | Asignado | Sí | Perfil y asignación | Escritura ADM o DOC asignado |
| Respuestas correctas | Ver | No | No | Asignado | Sí | Nunca enviadas al alumno antes de corregir | Columnas o tabla sin lectura para ALU |
| Intento | Iniciar / enviar | No | Propio + Inscripto | No | No | Control de intentos y tiempo en servidor; nota calculada en servidor | Inserción propia; sin actualización de nota por ALU |
| Intento | Ver | No | Propio | ? Asignado [D-09] | Sí | — | Lectura propia, ADM, DOC según D-09 |
| Certificado | Emitir | No | No (automático) | No | No (automático) | Emisión por proceso de servidor idempotente | Inserción solo por función de servidor; restricción única por aprobación |
| Certificado | Ver | Validación por código | Propio | ? Asignado [D-09] | Sí | — | Lectura propia o ADM |

### Mensajería

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Consulta (conversación) | Iniciar | No | Inscripto (curso o lección) | No | Con cualquier usuario | Inscripción; destinatario [DP-12] | Inserción según inscripción o ADM |
| Consulta | Responder | No | Participante | Participante (cursos Asignado) | Participante | Pertenencia a la conversación | Inserción solo participantes |
| Consulta | Leer | No | Participante | Participante (cursos Asignado) | Participante; otras ? [D-13] | Pertenencia | Lectura solo participantes (ADM según D-13) |
| Estado leído | Marcar | No | Propio | Propio | Propio | — | Actualización solo de la marca propia |

### Administración y reportes

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Panel de indicadores | Ver | No | No | No | Sí | Perfil ADM | Lectura agregada solo ADM |
| Reportes de progreso, inscriptos y completados | Ver | No | No | ? Asignado [D-09] | Sí | Perfil | Lectura ADM (DOC según D-09) |
| Registro de acciones administrativas | Ver | No | No | No | Sí | Perfil ADM | Lectura ADM; sin actualización ni borrado para ningún perfil desde la aplicación |
| Registro de acciones administrativas | Escribir | No | No | No | Automático | Escrito por el servidor en cada acción sensible | Inserción solo por función de servidor o trigger |

## 4. Reglas transversales

- Ocultar un control en la interfaz no reemplaza ninguna de las dos capas (CLAUDE.md §4).
- Los identificadores en URLs no otorgan acceso: toda lectura por identificador verifica pertenencia (IDOR, Propuesta §09 OWASP).
- Usuario desactivado: sin acceso al campus ni a la administración; efectos adicionales [DP-16].
- Al quitar una asignación o una inscripción, el acceso se revoca en la siguiente solicitud.
- Cada fila "?" debe resolverse antes de implementar el recurso; mientras tanto se implementa la opción más restrictiva.

## 5. Ampliación de Fase 1 (28/11/2026)

Fuente: `ampliacion-fase-1.md`. Leyenda adicional: **Verificado** = alumno activo con correo verificado. **Visible** = registro publicado o marcado visible por ADM.

Reemplazos: la fila "Cuenta · Registro autónomo · ? [D-06]" queda resuelta por la fila "Cuenta (registro público)" de esta sección. La fila "Inscripción · Crear" se amplía: además de ADM, la crea el servidor al aprobarse una solicitud.

### Programas y áreas temáticas

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Programa (ficha) | Ver | Publicado | Publicado | Publicado | Sí | Filtrar por estado; solo cursos publicados del programa | Lectura pública solo de programas publicados |
| Programa | Crear / editar / ordenar cursos | No | No | No | Sí | Perfil ADM; tipo validado; registro de acción | Escritura solo ADM |
| Programa | Publicar / despublicar | No | No | No | Sí | Perfil ADM; registro de acción | Escritura solo ADM |
| Inscripción a programa | Crear | No | No | No | Sí (manual o por aprobación) | Crea inscripciones a sus cursos sin duplicar | Restricción única alumno-programa; inserción ADM o función de servidor |
| Inscripción a programa | Ver | No | Propio | No | Sí | — | Lectura propia o ADM |
| Área temática | Ver | Visible | Visible | Visible | Sí | — | Lectura pública solo de áreas visibles |
| Área temática | Crear / editar / asignar | No | No | No | Sí | Perfil ADM | Escritura solo ADM |

### Contenido institucional y publicaciones

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Autoridad académica | Ver | Visible | Visible | Visible | Sí | Solo campos publicables | Lectura pública solo de visibles |
| Autoridad académica | Crear / editar / ordenar / ocultar | No | No | No | Sí | Perfil ADM; saneo; registro de acción | Escritura solo ADM |
| Convenio | Ver | Publicado | Publicado | Publicado | Sí | — | Lectura pública solo de publicados |
| Convenio | Crear / editar | No | No | No | Sí | Perfil ADM; saneo; registro de acción | Escritura solo ADM |
| Convenio | Publicar | No | No | No | Sí | Exige confirmación institucional y, si declara reconocimiento oficial, referencia al acuerdo | Escritura solo ADM; restricción que impide estado publicado sin confirmación |
| Texto de certificaciones | Ver / editar | Ver | Ver | Ver | Ver y editar | Perfil ADM para editar; saneo | Lectura pública; escritura solo ADM |
| Publicación (noticia / investigación) | Ver | Publicado | Publicado | Publicado | Sí, incluidos borradores | Filtrar por estado | Lectura pública solo de publicadas |
| Publicación | Crear / editar / publicar | No | No | No ? [DP-21] | Sí | Perfil ADM; saneo; registro de acción | Escritura solo ADM |
| Imagen institucional | Subir | No | No | No | Sí | Tipo y tamaño | Escritura solo ADM; lectura pública [DP-21] |

### Registro y solicitudes de inscripción

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Cuenta (registro público) | Crear | Sí | — | — | — | Antiautomatización, límite por origen, respuesta uniforme, perfil fijo alumno | Perfil asignado solo alumno; sin columna de rol escribible por el usuario |
| Verificación de correo | Reenviar | Sí | Propio | — | — | Límite de solicitudes, respuesta uniforme | — |
| Solicitud de inscripción | Crear | No | Verificado (oferta publicada y abierta) | No | No | Sin duplicado pendiente ni inscripción previa; límite de solicitudes | Inserción solo `alumno = auth.uid()`; restricción única de pendiente por alumno-oferta |
| Solicitud de inscripción | Ver | No | Propio | No ? [DP-19] | Sí | — | Lectura propia o ADM |
| Solicitud de inscripción | Aprobar / rechazar | No | No | No ? [DP-19] | Sí | Solo pendientes; decisión única ante concurrencia; registro de acción | Actualización de estado solo ADM; alumno no modifica estado |
| Apertura de inscripciones de una oferta | Abrir / cerrar | No | No | No | Sí | Perfil ADM; registro de acción | Escritura solo ADM |

### Historial académico

| Recurso | Acción | ANON | ALU | DOC | ADM | Servidor | RLS |
|---|---|---|---|---|---|---|---|
| Historial académico | Ver | No | Propio | Solo cursos Asignado (D-09) [DP-22] | Sí | Verificar pertenencia por identificador | Derivado de inscripciones, intentos y certificados con sus políticas vigentes |
