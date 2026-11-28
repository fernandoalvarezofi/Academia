# Flujos principales · Fase 1

Fuente: Propuesta §04, §05 ("Recorrido completo del alumno en un curso", "Ciclo cerrado desde la inscripción hasta el certificado"), §06 ("cada módulo se considera entregado cuando cumple los recorridos definidos en la etapa de análisis"), §07, §09; Director "Fase 1". Requisitos en `requisitos-fase-1.md`.

Entornos: PUB (sitio público), CAM (campus), ADMIN (administración académica; el panel docente forma parte de este entorno, ver D-09).

---

## F-01 Preparación y publicación de un curso

Actores: ADM, DOC. Entorno: ADMIN. Ref: Propuesta §04 (Cursos, Docentes, Video), §07.

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ADM | Crea el curso en borrador | Curso no visible en catálogo ni campus | RF-CUR-01, RF-CUR-04 |
| 2 | ADM | Asigna uno o más docentes | Asignación registrada en el registro de acciones | RF-DOC-02, RF-ADM-05 |
| 3 | DOC | Ingresa al panel y ve solo sus cursos asignados | Un curso no asignado no aparece ni es accesible por URL | RF-DOC-03 |
| 4 | DOC | Crea módulos y lecciones, carga videos y materiales | Video procesado en Bunny Stream; archivos en almacenamiento privado | RF-CUR-02, RF-CUR-03, RF-VID-03 |
| 5 | DOC | Crea un cuestionario con intentos, tiempo y nota mínima | Cuestionario guardado | RF-EVA-01 a RF-EVA-05 |
| 6 | ADM o DOC | Cambia el curso a publicado | Curso visible en catálogo y en el campus de los inscriptos | RF-CUR-04 [D-09] |

Excepciones: tipo de archivo no permitido (rechazo con mensaje); fallo de procesamiento de video (estado de error visible); DOC intenta editar un curso no asignado (denegación).

## F-02 Alta de alumno e inscripción

Actores: ADM, ALU. Entornos: ADMIN, CAM. Ref: Propuesta §04 (Alumnos, Comunicación), §13 (Modalidad de acceso).

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ADM | Da de alta al alumno | Cuenta creada; correo de registro enviado; acción registrada | RF-ALU-01, RF-COM-01, RF-ADM-05 |
| 2 | ALU | Accede desde el correo y define su contraseña | Puede iniciar sesión | RF-ADM-02 |
| 3 | ALU | (Opcional) Activa 2FA | 2FA requerido en próximos inicios | RNF-SEG-02 |
| 4 | ADM | Inscribe al alumno en un curso publicado | Inscripción única; correo de inscripción enviado | RF-ALU-03, RF-COM-03 |
| 5 | ALU | Abre el campus | El curso aparece en su panel con 0 % de avance | RF-CAM-01 |

Excepciones: correo duplicado (rechazo); inscripción repetida (sin duplicado); intentos fallidos de inicio de sesión (bloqueo temporal, RNF-SEG-03). Variante de registro autónomo: definida por la ampliación (ADR 0008), ver F-11.

## F-03 Cursado completo hasta el certificado

Actor: ALU. Entorno: CAM. Ref: Propuesta §04 (Campus, Video, Evaluaciones, Certificados, Comunicación), §05.

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ALU | Abre el curso desde el panel | Ve módulos y lecciones en orden y su próxima lección | RF-CAM-01, RF-CAM-02 |
| 2 | ALU | Reproduce el video de una lección | Reproducción con enlace firmado temporal | RF-VID-02 |
| 3 | ALU | Descarga un material | Descarga con enlace firmado temporal | RF-CAM-03 |
| 4 | ALU | Completa la lección | Avance registrado; porcentaje actualizado | RF-CAM-04 [DP-10] |
| 5 | ALU | Cierra sesión y vuelve más tarde; pulsa "continuar" | Abre la lección correspondiente | RF-CAM-05 |
| 6 | ALU | Rinde el cuestionario | Nota calculada en servidor; intento registrado | RF-EVA-02, RF-EVA-06 |
| 7 | ALU | No aprueba y reintenta dentro del máximo | Nuevo intento permitido; al superar el máximo, rechazado | RF-EVA-03 |
| 8 | Sistema | El alumno cumple la condición de aprobación del curso | Se emite un único certificado con código único; correo enviado | RF-CER-02 a RF-CER-04, RF-COM-04 [DP-06] |
| 9 | ALU | Abre "mis certificados" | Ve el certificado y su código | RF-CAM-07 |

Excepciones: tiempo límite vencido [DP-17]; enlace firmado vencido (se solicita uno nuevo al recargar); alumno desactivado durante el cursado [DP-16].

## F-04 Consulta alumno-docente

Actores: ALU, DOC. Entornos: CAM, ADMIN. Ref: Propuesta §04 (Mensajería, Docentes).

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ALU | Desde una lección, escribe una consulta | Conversación vinculada a curso y lección | RF-MSJ-01 |
| 2 | Sistema | Avisa al docente | Correo de mensaje nuevo [DP-12 destinatario] | RF-MSJ-03 |
| 3 | DOC | Ve la consulta en su bandeja de no leídos y responde | Mensaje leído; respuesta registrada | RF-MSJ-02, RF-MSJ-05 |
| 4 | Sistema | Avisa al alumno | Correo de mensaje nuevo | RF-MSJ-03 |
| 5 | ALU | Lee la respuesta en el historial | Historial completo de la conversación | RF-MSJ-04 |

Excepciones: alumno no inscripto intenta escribir (denegación); docente de otro curso intenta leer (denegación).

## F-05 Mensaje del administrador a un usuario

Actores: ADM, cualquier usuario. Ref: Propuesta §04 (Mensajería).

1. ADM inicia una conversación con un alumno o docente (RF-MSJ-06).
2. El destinatario recibe correo y ve la conversación en su bandeja (RF-MSJ-03, RF-MSJ-05).
3. Respuesta del destinatario: [D-13].

## F-06 Clase en vivo y publicación de la grabación

Actores: DOC o ADM, ALU. Ref: Propuesta §04 (Video y clases en vivo), §12.

1. DOC publica en el curso el enlace de Zoom o Meet (RF-VID-04).
2. ALU inscripto ve el enlace en el curso y asiste en la herramienta externa. La plataforma no registra asistencia (Propuesta §12).
3. DOC sube la grabación como lección nueva (RF-VID-05).
4. ALU ve la nueva lección y su avance se calcula como en F-03.

Frecuencia y herramienta: [DP-07].

## F-07 Validación pública de certificado

Actor: ANON. Entorno: PUB. Ref: Propuesta §04 (Certificados), §02.

1. ANON abre la página de validación e ingresa el código (RF-CER-05).
2. Código válido: ve los datos del certificado definidos en [DP-06].
3. Código inválido: mensaje de no encontrado, sin datos adicionales.
4. Solicitudes excesivas: límite aplicado.

## F-08 Exploración pública y contacto

Actor: ANON. Entorno: PUB. Ref: Propuesta §04 (Sitio público).

1. ANON entra a la página principal (RF-CAT-01).
2. Busca y filtra el catálogo (RF-CAT-02 a RF-CAT-04).
3. Abre la ficha de un curso y el perfil de su docente (RF-CAT-05, RF-CAT-06).
4. Consulta preguntas frecuentes o contacto (RF-CAT-07, RF-CAT-08).

Acceso posterior: registro público y solicitud de inscripción aprobada por ADM (F-11), o alta e inscripción por ADM (F-02). En Fase 1 no hay compra (Propuesta §12). Ampliación: el recorrido incluye programas, áreas temáticas y contenido institucional (F-12, F-13).

## F-09 Desactivación de un alumno

Actor: ADM. Ref: Propuesta §04 (Alumnos).

1. ADM desactiva al alumno; acción registrada (RF-ALU-04, RF-ADM-05).
2. El alumno no puede acceder al campus en su siguiente solicitud.
3. Efectos sobre progreso, certificados y validación pública: [DP-16].
4. ADM lo reactiva y el alumno recupera el acceso a sus inscripciones.

## F-10 Seguimiento administrativo

Actor: ADM. Ref: Propuesta §04 (Reportes, Perfiles).

1. ADM abre el panel de indicadores generales (RF-ADM-04 [DP-13]).
2. Consulta progreso por curso, inscriptos y completados (RF-REP-02 a RF-REP-04 [D-10]).
3. Abre el progreso de un alumno (RF-REP-01).
4. Revisa el registro de acciones administrativas (RF-ADM-05).
5. (Ampliación) Abre el historial académico de un alumno (RF-HIS-02) y la bandeja de solicitudes pendientes (RF-SOL-03).

---

Flujos de la ampliación (ADR 0008; requisitos en `ampliacion-fase-1.md`).

## F-11 Registro público, solicitud y aprobación

Actores: ANON, ALU, ADM. Entornos: PUB, CAM, ADMIN. Ref: Ampliación 28/11/2026; Propuesta §08, §09, §12.

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ANON | En la ficha de un curso o programa con inscripciones abiertas elige solicitar | Es dirigido a registrarse o iniciar sesión | RF-SOL-01, RF-SOL-02 |
| 2 | ANON | Se registra, acepta la política de privacidad y supera el control antiautomatización | Cuenta alumno sin verificar; correo de verificación enviado; respuesta uniforme | RF-REG-01, RF-REG-03 [DP-29] |
| 3 | ALU | Verifica el correo e inicia sesión | Campus con panel e historial vacíos | RF-REG-02, RF-REG-04 |
| 4 | ALU | Envía la solicitud | Solicitud pendiente visible en "mis solicitudes" | RF-SOL-01, RF-SOL-05 |
| 5 | ADM | Aprueba la solicitud | Inscripción al curso o al programa y sus cursos; correo de inscripción; acción registrada | RF-SOL-03, RF-PRO-05, RF-COM-03 |
| 6 | ALU | Abre el campus | Curso o programa en el panel con progreso 0 | RF-CAM-01, RF-PRO-06 |

Excepciones: control antiautomatización inválido o exceso de registros (rechazo); enlace de verificación vencido (no verifica, se pide otro); solicitud duplicada, oferta cerrada o ya inscripto (rechazo); ADM rechaza (sin inscripción, correo de rechazo con motivo opcional, RF-SOL-06 [DP-27]); dos decisiones concurrentes (un único resultado).

## F-12 Preparación y publicación de un programa

Actor: ADM. Entornos: ADMIN, PUB. Ref: Ampliación 28/11/2026.

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ADM | Crea un programa en borrador con tipo y área temática | No visible en el portal | RF-PRO-01, RF-PRO-02, RF-ARE-01 [DP-24] |
| 2 | ADM | Agrega y ordena cursos | Solo los cursos publicados se mostrarán en la ficha | RF-PRO-02 |
| 3 | ADM | Publica y abre inscripciones | Visible en su sección por tipo, en su área y en "Inscripciones"; acciones registradas | RF-PRO-03, RF-PRO-04, RF-SOL-02, RF-ARE-02 |
| 4 | ADM | Agrega un curso con el programa ya en marcha | Sin inscripción automática de los inscriptos; ADM puede inscribirlos manualmente | RF-PRO-05 [DP-25] |

Excepciones: tipo inválido (rechazo); DOC intenta editar el programa (denegación); despublicar con inscriptos conserva las inscripciones [DP-18, DP-26].

## F-13 Contenido institucional y publicaciones

Actores: ADM, ANON. Entornos: ADMIN, PUB. Ref: Ampliación 28/11/2026; Propuesta §12.

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ADM | Carga una autoridad y la marca visible | Aparece en "Autoridades académicas" en el orden definido | RF-INS-02 |
| 2 | ADM | Intenta publicar un convenio sin confirmación institucional, o con reconocimiento oficial sin referencia al acuerdo | Publicación rechazada | RF-INS-03 |
| 3 | ADM | Crea una noticia en borrador y la publica | Visible con fecha de publicación; acción registrada | RF-PUB-01 a RF-PUB-03 |
| 4 | ANON | Recorre convenios y certificaciones, noticias e investigaciones | Solo registros publicados; la página de certificaciones enlaza a la validación pública | RF-INS-04, RF-PUB-03, RF-CER-05 |

Excepciones: DOC o ALU intenta editar contenido institucional (denegación); texto con script (saneado, no se ejecuta); sección sin contenido (estado vacío). Ningún dato relevado de Cliclex se publica sin confirmación [DP-23].

## F-14 Consulta del historial académico

Actor: ALU (y ADM). Entornos: CAM, ADMIN. Ref: Ampliación 28/11/2026.

1. ALU abre "Historial" y ve cursos y programas con estado, fechas, notas por cuestionario y certificados (RF-HIS-01 [DP-22, DP-28]).
2. Una inscripción cancelada por ADM figura como baja, con su progreso conservado (RF-HIS-03 [DP-26]).
3. ALU intenta abrir el historial de otro alumno por identificador: denegación (RF-HIS-02).
4. ADM abre el historial de cualquier alumno desde la administración (RF-HIS-02).
