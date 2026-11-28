# Ampliación del alcance de Fase 1

Origen: ampliación autorizada explícitamente por el responsable del proyecto el 28/11/2026 ("Ampliación 28/11/2026"). Complementa `requisitos-fase-1.md`; no modifica sus requisitos. Convenciones, perfiles (ANON, ALU, DOC, ADM) y RNF de `requisitos-fase-1.md` se aplican igual. Referencias: `roles-y-permisos.md` (sección 5), `definiciones-pendientes.md` (DP-18 a DP-29), `discrepancias.md` (D-17 a D-19). Incorporados a Fase 1 por ADR 0008.

Regla aplicada: lo contemplado se mantiene; lo parcial se completa; lo no contemplado se agrega. Ningún punto se difiere a fases posteriores. Pagos y comercialización siguen excluidos (Propuesta §12).

Institución cliente: Laboratorio Cliclex ONG. Los datos de `docs/plan-de-desarrollo/relevamiento-cliclex.md` ("Relevamiento") se usan solo como ejemplos para precisar requisitos. Ningún dato relevado (ejes, alianzas, oferta, autoridades, noticias, logotipo) se carga en la plataforma como real sin confirmación de la institución [DP-23].

## 1. Estado previo

### A. Portal institucional

| Punto | Estado previo | Requisitos existentes | Requisitos nuevos o complementarios |
|---|---|---|---|
| Inicio institucional | Contemplado | RF-CAT-01, RF-CAT-09 | RF-INS-01 (navegación a las secciones nuevas), RF-ARE-02 (áreas temáticas en el inicio) |
| Programas académicos | No contemplado (Fase 2, Propuesta §04; D-05) | — | RF-PRO-01 a RF-PRO-07 |
| Diplomaturas y especializaciones | No contemplado | — | RF-PRO-01, RF-PRO-03, RF-PRO-04 |
| Cursos y seminarios | Parcial: cursos sí; tipo "seminario" no; filtros sin criterio definido (DP-11) | RF-CAT-02 a RF-CAT-05, RF-CUR-01 a RF-CUR-05 | RF-PRO-01, RF-PRO-03, RF-PRO-04, RF-ARE-01, RF-ARE-02 |
| Cuerpo docente | Contemplado | RF-CAT-06, RF-DOC-01 | — |
| Autoridades académicas | No contemplado | — | RF-INS-02, RF-INS-06 |
| Convenios y certificaciones | Parcial: validación pública de certificados sí; sección institucional no | RF-CER-01, RF-CER-05 | RF-INS-03, RF-INS-04, RF-INS-06 |
| Noticias e investigaciones | No contemplado ("novedades" en Fase 2, Propuesta §04) | — | RF-PUB-01 a RF-PUB-03 |
| Inscripciones | Parcial: solo inscripción manual por ADM | RF-ALU-03, RF-COM-03 | RF-SOL-01 a RF-SOL-06 |

### B. Campus

| Punto | Estado previo | Requisitos existentes | Requisitos nuevos o complementarios |
|---|---|---|---|
| Registro e inicio de sesión | Parcial: inicio de sesión sí; registro público excluido por DP-03 | RF-ADM-02, RF-COM-01, RF-COM-02, RNF-SEG-02, RNF-SEG-03 | RF-REG-01 a RF-REG-04 |
| Panel personal del estudiante | Contemplado | RF-CAM-01, RF-CAM-05 | RF-PRO-06 (programas en el panel), RF-SOL-05 (solicitudes) |
| Cursos y módulos | Contemplado | RF-CAM-02, RF-CUR-01, RF-CUR-02 | — |
| Clases y materiales | Contemplado | RF-CAM-03, RF-CUR-03, RF-VID-01 a RF-VID-05 | — |
| Evaluaciones | Contemplado | RF-CAM-06, RF-EVA-01 a RF-EVA-06 | — |
| Seguimiento del progreso | Contemplado (por curso) | RF-CAM-04, RF-CAM-05, RF-ALU-05, RF-REP-01 a RF-REP-04 | RF-PRO-06 (progreso por programa) |
| Certificados | Contemplado (por curso) | RF-CAM-07, RF-CER-01 a RF-CER-05, RF-COM-04 | Certificado de programa: pregunta abierta [DP-18] |
| Historial académico | No contemplado (Fase 2, Propuesta §04) | — | RF-HIS-01 a RF-HIS-03 |
| Administración de alumnos y docentes | Contemplado | RF-ALU-01 a RF-ALU-05, RF-DOC-01 a RF-DOC-03, RF-ADM-03 | RF-REG-04 (cuentas autorregistradas en la gestión de alumnos) |

---

## 2. Programas académicos (RF-PRO)

### RF-PRO-01 Programa académico con tipo
- Ref: Ampliación 28/11/2026; Propuesta §02 ("publicar programas de formación"), §03 (sitio público: "programas").
- Criterios:
  - Un programa tiene nombre, descripción, tipo y la lista ordenada de cursos que agrupa.
  - El tipo es exactamente uno de: diplomatura, especialización, curso, seminario. Otro valor se rechaza en servidor.
  - Un programa agrupa cursos existentes (RF-CUR-01); el curso conserva su contenido, docentes y estado propios.
  - Ejemplo de tipo "diplomatura" (Relevamiento, no se carga sin confirmación [DP-23]): Diplomatura Iberoamericana en Ciberdelincuencia y Nuevas Tecnologías.
  - Cantidad de cursos por tipo, cursos compartidos entre programas y relación con cursos sin programa: [DP-18].

### RF-PRO-02 Gestión de programas
- Ref: Ampliación 28/11/2026.
- Criterios:
  - ADM crea, edita, agrega, quita y ordena cursos de un programa.
  - DOC, ALU y ANON reciben denegación en servidor y RLS al intentar crear o editar un programa.
  - Estados borrador y publicado: un programa en borrador no aparece en el portal y su URL responde como inexistente.
  - Un programa publicado muestra solo sus cursos publicados.
  - Crear, editar, publicar y despublicar quedan en el registro de acciones administrativas (RF-ADM-05).
  - Despublicar o modificar cursos de un programa con inscriptos: [DP-18].

### RF-PRO-03 Secciones públicas por tipo
- Ref: Ampliación 28/11/2026 (portal: programas académicos; diplomaturas y especializaciones; cursos y seminarios).
- Criterios:
  - "Programas académicos" lista todos los programas publicados, paginado, con filtro por tipo.
  - "Diplomaturas y especializaciones" lista solo programas publicados de esos dos tipos.
  - "Cursos y seminarios" lista solo programas publicados de esos dos tipos [DP-18: inclusión de cursos sin programa].
  - Cada sección tiene estado vacío cuando no hay programas publicados de esos tipos.
  - Cada sección cumple RF-CAT-09 (título, meta descripción y URL propios).

### RF-PRO-04 Ficha pública del programa
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Accesible por ANON para programas publicados.
  - Muestra nombre, tipo, descripción, cursos publicados que lo componen en orden, con enlace a la ficha de cada curso (RF-CAT-05), y los docentes de esos cursos con enlace a su perfil (RF-CAT-06).
  - No expone contenido restringido de los cursos (RF-CAT-05).
  - Muestra la acción de solicitar inscripción solo si las inscripciones del programa están abiertas (RF-SOL-02).
  - No muestra precios, aranceles ni medios de pago (Propuesta §12) [DP-19].
  - Campos adicionales (duración, carga horaria, modalidad, requisitos de admisión, título que otorga): [DP-18].

### RF-PRO-05 Inscripción a un programa
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Aprobar una solicitud a un programa (RF-SOL-03) registra la inscripción del alumno al programa y a cada curso publicado que lo compone.
  - Si el alumno ya estaba inscripto a alguno de esos cursos, no se genera inscripción duplicada.
  - El programa aparece en el panel del alumno (RF-PRO-06).
  - ADM puede inscribir manualmente a un alumno a un programa con el mismo efecto (completa RF-ALU-03).
  - Cursos agregados al programa después de la inscripción: [DP-18].

### RF-PRO-06 Progreso del programa
- Ref: Ampliación 28/11/2026 (campus: panel personal, seguimiento del progreso).
- Criterios:
  - El panel del alumno muestra cada programa inscripto con sus cursos y la cantidad de cursos aprobados sobre el total.
  - El progreso por curso sigue RF-CAM-04 y la aprobación del curso DP-06.
  - ADM ve el mismo dato por alumno y por programa (completa RF-ALU-05 y RF-REP-01).
  - Regla de programa completado: [DP-18].

### RF-PRO-07 Certificado de programa
- Ref: Ampliación 28/11/2026 (no indica certificado por programa).
- Criterios: no se implementa hasta resolver [DP-18]. Los certificados de Fase 1 siguen siendo por curso (RF-CER-01 a RF-CER-05).

---

## 2.1 Áreas temáticas (RF-ARE)

### RF-ARE-01 Áreas temáticas administrables
- Ref: Ampliación 28/11/2026; Relevamiento ("Ejes de acción"); completa RF-CAT-04 y DP-11.
- Criterios:
  - ADM crea, edita, ordena y oculta áreas temáticas, y asigna una o más a cada curso y programa [DP-18: cantidad por oferta].
  - DOC, ALU y ANON reciben denegación en servidor y RLS al editar áreas.
  - Áreas candidatas (Relevamiento, a confirmar [DP-23]): ciberacoso; delitos informáticos y cibercrimen; cripto-activos y evidencia digital; inteligencia artificial y sociedad digital; protección de datos personales; proyectos TIC.

### RF-ARE-02 Filtro y navegación por área
- Ref: Ampliación 28/11/2026; Propuesta §04 (Sitio público: "catálogo con búsqueda y filtros").
- Criterios:
  - El catálogo de cursos (RF-CAT-04) y las secciones de programas (RF-PRO-03) filtran por área temática; el filtro se combina con búsqueda y tipo.
  - Cada área visible tiene una página pública con sus cursos y programas publicados, con estado vacío si no tiene ninguno.
  - El inicio institucional enlaza a las áreas visibles; un área oculta no aparece ni filtra.

---

## 3. Contenido institucional (RF-INS)

### RF-INS-01 Navegación del portal institucional
- Ref: Ampliación 28/11/2026; complementa RF-CAT-01 sin modificarlo.
- Criterios:
  - La navegación pública da acceso a: inicio, programas académicos, diplomaturas y especializaciones, cursos y seminarios, cuerpo docente, autoridades académicas, convenios y certificaciones, noticias e investigaciones, inscripciones, preguntas frecuentes y contacto.
  - Una sección sin contenido publicado muestra estado vacío; no se muestra contenido de ejemplo (CLAUDE.md §8).
  - Todas las secciones cumplen RF-CAT-09.

### RF-INS-02 Autoridades académicas
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Página pública con las autoridades visibles, en el orden definido por ADM.
  - Cada autoridad tiene como mínimo nombre y cargo; campos adicionales: [DP-21]. Ejemplo de cargos (Relevamiento): Director General, Director Ejecutivo; nombres a confirmar [DP-23].
  - ADM crea, edita, ordena, oculta y muestra autoridades; una autoridad oculta no aparece en el portal.
  - No expone correo ni datos personales no destinados a publicación (Propuesta §09, Ley 25.326).
  - Solo se publican autoridades cargadas por ADM con datos provistos por la institución (Propuesta §11; CLAUDE.md §8).

### RF-INS-03 Convenios
- Ref: Ampliación 28/11/2026; Propuesta §12 ("Acreditaciones externas: la plataforma emite certificados propios; el reconocimiento oficial depende de acuerdos institucionales").
- Criterios:
  - Página pública con los convenios en estado publicado; borradores no visibles.
  - Cada convenio tiene como mínimo institución contraparte, descripción del alcance real y la marca "confirmado por la institución"; campos adicionales: [DP-21].
  - El servidor rechaza publicar un convenio sin la marca de confirmación institucional.
  - Las alianzas del Relevamiento (por ejemplo, Colegio de Abogados de Catamarca o Universidad Siglo XXI) son candidatas; ninguna se publica hasta su confirmación con alcance real [DP-23]. Mencionar una alianza no implica acreditación oficial (Propuesta §12).
  - ADM crea, edita, publica y despublica convenios; cada acción queda en RF-ADM-05.
  - Un convenio solo puede describir reconocimiento oficial, aval o acreditación de títulos o certificados si ADM registra en él la referencia al acuerdo institucional que lo respalda; sin esa referencia el servidor rechaza la publicación de un convenio marcado como de reconocimiento oficial.
  - El portal no muestra logos ni nombres de instituciones sin convenio cargado y publicado.

### RF-INS-04 Certificaciones
- Ref: Ampliación 28/11/2026; Propuesta §04 (Certificados), §12.
- Criterios:
  - Página pública que describe los certificados que emite la academia y enlaza a la validación pública (RF-CER-05).
  - La página indica que los certificados son propios de la academia y no afirma reconocimiento oficial, salvo los convenios publicados según RF-INS-03.
  - Texto editable por ADM; texto definitivo provisto por la institución [DP-21].

### RF-INS-05 Contenido institucional sin datos ficticios
- Ref: Ampliación 28/11/2026; CLAUDE.md §8.
- Criterios: autoridades, convenios, certificaciones y publicaciones se muestran solo si existen registros publicados cargados por ADM; los seeds de desarrollo no llegan a producción.

### RF-INS-06 Administración del contenido institucional
- Ref: Ampliación 28/11/2026; Propuesta §09 (OWASP).
- Criterios:
  - Solo ADM crea, edita, publica y ordena autoridades, convenios, texto de certificaciones y publicaciones; DOC, ALU y ANON reciben denegación en servidor y RLS.
  - ANON solo lee registros publicados o visibles.
  - Todo texto con formato se sanea en servidor; un intento de inyectar script no se ejecuta al mostrarse (XSS).
  - Imágenes (fotos, logos): tipo y tamaño validados en servidor; forma de almacenamiento público: [DP-21].
  - Cambios de estado y ediciones quedan en RF-ADM-05.

---

## 4. Noticias e investigaciones (RF-PUB)

### RF-PUB-01 Publicaciones con tipo y estado
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Una publicación tiene título, tipo (noticia o investigación), resumen, cuerpo, fecha de publicación y estado (borrador o publicado).
  - Una publicación en borrador no aparece en el portal y su URL responde como inexistente.
  - Al pasar a publicado se registra la fecha de publicación y aparece en el portal.
  - Autores, imagen destacada, adjuntos y etiquetas: [DP-21].
  - Ejemplos del tipo de contenido (Relevamiento): convenios firmados, lanzamiento de una diplomatura, charlas de concientización. Migrar las noticias existentes requiere autorización de la institución y no forma parte del desarrollo (Propuesta §12, producción de contenido) [DP-23].

### RF-PUB-02 Gestión de publicaciones
- Ref: Ampliación 28/11/2026.
- Criterios:
  - ADM crea, edita, publica y despublica publicaciones; cada cambio de estado queda en RF-ADM-05.
  - DOC, ALU y ANON reciben denegación en servidor y RLS. Participación de DOC como autor: [DP-21].
  - El cuerpo se sanea según RF-INS-06.

### RF-PUB-03 Sección pública de noticias e investigaciones
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Listado paginado de publicaciones publicadas, ordenado por fecha de publicación descendente, con filtro por tipo.
  - Página de detalle por publicación con título, meta descripción y URL legible propios (RF-CAT-09).
  - Estado vacío cuando no hay publicaciones publicadas.

---

## 5. Solicitudes de inscripción (RF-SOL)

### RF-SOL-01 Solicitud de inscripción desde el portal
- Ref: Ampliación 28/11/2026; Propuesta §13 (Modalidad de acceso: "inscripción gestionada").
- Criterios:
  - Desde la ficha de un curso (RF-CAT-05) o de un programa (RF-PRO-04) con inscripciones abiertas, un ALU con sesión iniciada y correo verificado envía una solicitud de inscripción.
  - ANON que intenta solicitar es dirigido a registrarse o iniciar sesión, y luego vuelve a la oferta [DP-19].
  - La solicitud queda en estado pendiente y guarda alumno, oferta (curso o programa), fecha y datos del formulario [DP-19].
  - No se acepta una segunda solicitud pendiente del mismo alumno a la misma oferta, ni una solicitud a una oferta en la que ya está inscripto, incluso con envíos concurrentes.
  - Una solicitud a una oferta en borrador o con inscripciones cerradas se rechaza en servidor.
  - El envío está sujeto a límite de solicitudes por usuario.

### RF-SOL-02 Página de inscripciones y apertura de ofertas
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Página pública "Inscripciones" que explica el proceso y lista los cursos y programas publicados con inscripciones abiertas, con enlace a su ficha.
  - ADM abre y cierra las inscripciones de cada curso y programa; el cambio queda en RF-ADM-05.
  - Una oferta con inscripciones cerradas no muestra la acción de solicitar.
  - Fechas de apertura y cierre, y cupos: [DP-19].

### RF-SOL-03 Aprobación y rechazo por el administrador
- Ref: Ampliación 28/11/2026.
- Criterios:
  - ADM ve el listado paginado de solicitudes, filtrable por estado y oferta.
  - ADM aprueba o rechaza una solicitud pendiente; DOC, ALU y ANON reciben denegación en servidor y RLS [DP-19: participación de DOC].
  - Aprobar crea la inscripción (RF-ALU-03 para cursos, RF-PRO-05 para programas) sin duplicados y envía el correo de inscripción (RF-COM-03).
  - Rechazar deja la solicitud rechazada sin crear inscripción y notifica al alumno por correo (RF-SOL-06).
  - Una solicitud ya aprobada o rechazada no puede volver a decidirse; dos decisiones concurrentes producen un único resultado.
  - Cada decisión guarda autor y fecha, y queda en RF-ADM-05.
  - Motivo de rechazo y nueva solicitud tras un rechazo: [DP-19].

### RF-SOL-04 Sin pagos
- Ref: Propuesta §12 (Pagos y comercialización); Ampliación 28/11/2026 ("sin pagos").
- Criterios: el circuito no incluye precios, checkout, pasarelas, medios de pago, facturación ni reembolsos; ninguna aprobación depende de un pago registrado en la plataforma.

### RF-SOL-05 Estado de las solicitudes para el alumno
- Ref: Ampliación 28/11/2026.
- Criterios:
  - En el campus, el alumno ve sus solicitudes con oferta, fecha y estado (pendiente, aprobada, rechazada).
  - Un alumno no ve solicitudes de otros (prueba IDOR).
  - Cancelación de una solicitud pendiente por el alumno: [DP-19].

### RF-SOL-06 Correo de rechazo de solicitud
- Ref: Ampliación 28/11/2026; complementa Propuesta §04 (Comunicación).
- Criterios: al rechazar una solicitud se envía un único correo al alumno que identifica la oferta; contenido y motivo: [DP-19]. Proveedor: DP-14.

---

## 6. Registro público (RF-REG)

Reemplaza la alternativa provisional DP-03 ("sin registro público") y resuelve D-06. RF-ALU-01 (alta por ADM) se mantiene.

### RF-REG-01 Registro público de alumnos
- Ref: Ampliación 28/11/2026; Propuesta §08 (Autenticación: "Registro"), §04 (Comunicación: "correos automáticos de registro").
- Criterios:
  - ANON crea una cuenta desde el portal con los datos obligatorios [DP-20] y acepta la política de privacidad (RNF-SEG-07); sin aceptación el registro se rechaza y se guarda la fecha de aceptación.
  - La cuenta creada tiene siempre perfil alumno; ningún dato enviado en el formulario permite obtener otro perfil.
  - La respuesta al registrar es la misma exista o no el correo (no revela cuentas existentes).
  - Validación de datos y política de contraseña en servidor.
  - Se envía el correo de registro y verificación (RF-COM-01, RF-REG-02).

### RF-REG-02 Verificación de correo
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Hasta verificar el correo, la cuenta no inicia sesión en el campus ni envía solicitudes de inscripción.
  - El enlace de verificación es de un solo uso y vence; vencido o reutilizado, no verifica.
  - El usuario puede pedir un nuevo enlace, con límite de solicitudes y respuesta uniforme.
  - Vencimiento del enlace y tratamiento de cuentas nunca verificadas: [DP-20].

### RF-REG-03 Protección contra automatización en el registro
- Ref: Propuesta §09 ("Límite de intentos y protección contra automatización en registro e inicio de sesión"); RNF-SEG-03.
- Criterios:
  - El registro exige un control antiautomatización validado en servidor; un envío sin control válido se rechaza.
  - Límite de registros por origen en una ventana de tiempo; superado, el servidor rechaza temporalmente.
  - Proveedor de captcha: pendiente (ADR 0007, "Pendiente"). El registro público no se habilita en producción sin ese control.

### RF-REG-04 Cuenta autorregistrada en el campus y la administración
- Ref: Ampliación 28/11/2026.
- Criterios:
  - Un alumno autorregistrado sin inscripciones entra al campus con panel e historial vacíos y no accede a contenido de cursos (RF-CUR-05).
  - ADM ve, edita, activa y desactiva cuentas autorregistradas igual que las creadas por ADM (RF-ALU-02, RF-ALU-04) y distingue el origen de la cuenta (registro público o alta por ADM).
  - 2FA opcional para el alumno (RNF-SEG-02).

---

## 7. Historial académico (RF-HIS)

### RF-HIS-01 Historial académico del alumno
- Ref: Ampliación 28/11/2026; Propuesta §07 (Alumno: "progreso y certificados propios").
- Criterios:
  - En el campus, el alumno ve todos sus cursos y programas inscriptos, incluidos los finalizados, con fecha de inscripción, estado y fecha de aprobación si corresponde.
  - Por curso muestra cada cuestionario con la nota que cuenta (DP-17), cantidad de intentos y resultado (aprobado o no aprobado).
  - Muestra los certificados emitidos con su código y acceso al certificado (RF-CAM-07).
  - Los datos coinciden con los registros de inscripciones, intentos y certificados; no se calculan ni cargan a mano.
  - Estados de curso y programa: [DP-22].

### RF-HIS-02 Acceso restringido al historial
- Ref: Ampliación 28/11/2026; Propuesta §07, §09.
- Criterios:
  - El alumno solo ve su propio historial; el acceso por identificador al historial de otro alumno se deniega (prueba IDOR).
  - ADM consulta el historial de cualquier alumno.
  - DOC solo ve datos de sus cursos asignados según D-09; no ve el historial completo [DP-22].

### RF-HIS-03 Conservación del historial
- Ref: Ampliación 28/11/2026; DP-16 (aprobada como provisional en ADR 0007).
- Criterios:
  - Desactivar al alumno conserva su historial; al reactivarlo el historial está completo.
  - Despublicar un curso o programa no elimina sus entradas del historial de los alumnos que lo cursaron.
  - Exportación o constancia descargable del historial: [DP-22].

---

## 8. Flujos complementarios

### F-A1 Registro, solicitud y aprobación

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ANON | Abre la ficha de un programa con inscripciones abiertas y elige solicitar | Es dirigido a registrarse o iniciar sesión | RF-PRO-04, RF-SOL-01 |
| 2 | ANON | Se registra superando el control antiautomatización | Cuenta alumno creada sin verificar; correo enviado | RF-REG-01, RF-REG-03 |
| 3 | ALU | Verifica el correo e inicia sesión | Accede al campus con panel vacío | RF-REG-02, RF-REG-04 |
| 4 | ALU | Envía la solicitud | Solicitud pendiente visible en el campus | RF-SOL-01, RF-SOL-05 |
| 5 | ADM | Aprueba la solicitud | Inscripción al programa y a sus cursos; correo de inscripción; acción registrada | RF-SOL-03, RF-PRO-05 |
| 6 | ALU | Abre el campus | Programa y cursos en el panel con progreso 0 | RF-PRO-06 |

Excepciones: control antiautomatización inválido (rechazo); enlace vencido (no verifica); solicitud duplicada (rechazo); oferta cerrada (rechazo); ADM rechaza (sin inscripción, correo de rechazo).

### F-A2 Publicación de contenido institucional

| # | Actor | Acción | Resultado verificable | Req. |
|---|---|---|---|---|
| 1 | ADM | Crea una noticia en borrador | No visible en el portal | RF-PUB-01 |
| 2 | ADM | La publica | Visible en el listado con fecha de publicación; acción registrada | RF-PUB-02, RF-PUB-03 |
| 3 | ADM | Carga un convenio marcado como de reconocimiento oficial sin referencia al acuerdo | Publicación rechazada | RF-INS-03 |
| 4 | DOC | Intenta editar una autoridad | Denegación en servidor y RLS | RF-INS-06 |

---

## 9. Preguntas abiertas para el usuario

Detalladas en `definiciones-pendientes.md` (DP-18 a DP-23) y `discrepancias.md` (D-17 a D-19). Bloqueantes para implementar: DP-18 (semántica de tipos y efecto de la inscripción a programa) y DP-19 (quién aprueba y datos del formulario). Bloquean solo la publicación en producción: DP-20 (proveedor de captcha) y DP-23 (confirmación institucional de los datos relevados y del logotipo).
