# Entornos y pantallas de Fase 1

> **PROVISIONAL** en lo visual. La lista de pantallas se basa en la Propuesta §03, §04 y §07 y en `docs/plan-de-desarrollo/instrucciones-del-director.md`. Los requisitos funcionales y criterios de aceptación son de `product-analyst` (`docs/requisitos/`); si difieren de este documento, prevalecen ellos y este documento se ajusta. Las dudas de alcance están marcadas como **[Consulta]** y resumidas al final.

Referencias: tokens en `sistema-de-diseno.md`, componentes en `componentes.md` (se citan como "componente N").

Breakpoints: **M** mobile < 768 px · **T** tablet 768–1023 px · **D** desktop ≥ 1024 px.

---

## 1. Principios compartidos entre entornos

- Mismo sistema de diseño, misma tipografía, mismos componentes. Lo que cambia entre entornos es la densidad, el layout y la prioridad del contenido.
- La sesión y el rol determinan a qué entorno se accede; ocultar navegación es UX, el control real está en servidor y base de datos (`CLAUDE.md` §4).
- Un usuario con sesión ve en el sitio público el acceso a su entorno ("Ir al campus" / "Ir a administración").

| | Sitio público | Campus | Administración |
|---|---|---|---|
| Prioridad | Presentar con autoridad | Aprender | Operar |
| Fondo de página | `canvas` con bandas `inverse` | `subtle`, contenido en `canvas` | `subtle`, contenido en `canvas` |
| Densidad | Amplia: secciones de 80–128 px | Media | Alta: tablas `body-sm`, botones `sm` |
| Navegación | Encabezado horizontal (componente 18) | Barra lateral (componente 19) con pocos ítems | Barra lateral con grupos |
| Tipografía dominante | `display`, `h1`, `body-lg` | `h1`, `h3`, `body` | `h1`, `body-sm` |
| Indexable | Sí (salvo autenticación) | No (`noindex`) | No (`noindex`) |

### Patrón de estados por entorno

| Estado | Regla general |
|---|---|
| Carga | Skeleton con la estructura de la vista (componente 37). Encabezado, navegación y `h1` se renderizan en el servidor y no esperan a los datos. |
| Vacío | Estado vacío en el área afectada (componente 36), nunca la página entera en blanco. |
| Error | Error de una sección: alerta en línea con "Reintentar" en esa sección (componente 29); el resto de la página sigue usable. Error de página: vista de error (sección 6). Sin detalles internos. |
| Éxito | Acción breve: toast (componente 28). Acción que cambia de contexto: redirección con toast o pantalla de confirmación. |
| Sin permiso | Vista 403 o redirección a ingresar; nunca contenido parcial de un recurso ajeno. |

---

## 2. Sitio público y catálogo

### 2.1 Layout y navegación

- Encabezado fijo (componente 18). Navegación principal con las secciones que tengan contenido publicado: Cursos · Instructores · La academia · Preguntas frecuentes · Contacto. Acción derecha: "Ingresar".
- Contenedor de 1200 px; columna editorial de 720 px para textos.
- Ritmo: secciones separadas por espacio y por alternancia `canvas` / `inverse`, no por tarjetas.
- Pie en banda `inverse` (componente 45) con enlace a "Validar un certificado".
- Estructura para buscadores (Propuesta §04): un `h1` por página, títulos y descripciones por página, URL legibles, datos estructurados (`Course`, `FAQPage`, `BreadcrumbList`, `Person` para instructores) y mapa del sitio. Implementación técnica de `frontend`.

### P-01 Página principal

**Objetivo**: presentar la academia y llevar al catálogo.

**Jerarquía**
1. Cabecera: `overline` (área, p. ej., "FORMACIÓN EN CIBERSEGURIDAD"), titular `display` con la propuesta de valor provista por la academia, párrafo `body-lg`, acciones "Ver cursos" (primario `lg`) y "Conocer la academia" (secundario `lg`). Fondo `inverse` con retícula de líneas finas.
2. Cursos destacados o más recientes publicados (tarjetas, componente 40), máximo 3, y enlace "Ver todo el catálogo".
3. Presentación breve de la academia (texto editorial en dos columnas en D) con enlace a P-02.
4. Instructores (avatares y nombres reales publicados), máximo 4, y enlace a P-05.
5. Preguntas frecuentes: las 3–4 primeras con enlace a P-07.
6. Cierre: banda `inverse` con llamada a contacto.

**Layout**: D titular a 8 de 12 columnas; T a 8 de 8; M a ancho completo con `display` en 40 px y acciones apiladas a ancho completo.

**Estados**
- Carga: la página se genera en el servidor; solo los bloques con datos (cursos, instructores) tienen skeleton si se cargan por separado.
- Vacío: si no hay cursos publicados, el bloque 2 no se muestra y la acción "Ver cursos" se reemplaza por "Contacto". Si no hay instructores publicados, el bloque 4 no se muestra.
- Error: si falla la carga de cursos, se omite el bloque y se registra el error; la página institucional no se rompe.
- Contenido faltante: el titular y los textos institucionales los provee la academia (Propuesta §11). Hasta entonces, en desarrollo se marcan `[PLACEHOLDER]`; no se publica copy inventado como definitivo. **No hay** métricas ("+1000 alumnos"), testimonios ni logos de clientes.

### P-02 La academia

**Objetivo**: presentación institucional. **[Consulta]** si es una página propia o una sección de P-01 (las instrucciones del director la mencionan; la Propuesta §04 habla de "página principal de la academia").

**Jerarquía**: `h1`, introducción `body-lg`, secciones editoriales con `h2` (misión, enfoque formativo, modalidad) según el contenido real que entregue la academia. Columna de 720 px con notas laterales en D.

**Estados**: página estática; si no hay contenido aprobado, no se publica ni se enlaza.

### P-03 Catálogo

**Objetivo**: encontrar un curso.

**Jerarquía**: `h1` "Cursos" y descripción breve · buscador (componente 12) · filtros (componente 13) · cantidad de resultados · grilla de tarjetas · paginación (componente 17).

**Layout**: D filtros en columna de 240 px y grilla de 3 columnas (2 en `lg`); T buscador arriba, botón "Filtros (n)" con panel lateral, grilla de 2; M una columna, botón de filtros fijo bajo el buscador.

**Estados**
- Carga: skeleton de 6 tarjetas (portada, dos líneas de texto).
- Vacío sin cursos publicados: "Todavía no hay cursos publicados." sin acción (o enlace a Contacto).
- Vacío por búsqueda o filtros: "No hay cursos que coincidan con «término»." y "Limpiar filtros".
- Error: alerta en línea "No se pudo cargar el catálogo. Reintentar".
- Éxito: resultados con "12 cursos" anunciado por `aria-live`.

**[Consulta]** facetas de filtro (categoría, nivel, modalidad, docente) y atributos de curso disponibles; la Propuesta no los define. Los filtros sin datos cargados no se muestran.

### P-04 Ficha de curso

**Objetivo**: entender qué ofrece el curso y cómo acceder.

**Jerarquía**
1. Migas (Cursos / {curso}), `overline` con categoría, `h1`, resumen `body-lg`.
2. Columna lateral (D) o bloque bajo el resumen (T, M): datos reales disponibles en `dl` (duración, modalidad, nivel, si existen), docentes asignados y la acción de acceso.
3. Descripción completa (columna de 720 px).
4. Qué se aprende / requisitos previos (si el docente los cargó).
5. Temario (componente 23, sin avance y sin enlaces a contenido).
6. Docentes con avatar, nombre y enlace a su perfil.
7. Preguntas frecuentes del curso si existen; si no, enlace a P-07.

**Acción de acceso**: la Fase 1 no tiene pagos ni autoinscripción definida (Propuesta §12 y §13, "Modalidad de acceso"). Para un usuario inscripto: "Ir al curso" (primario). Para el resto, **[Consulta]**: "Solicitar información" que lleva a Contacto con el curso preseleccionado, o ninguna acción. No se muestra un botón "Inscribirme" que no inscriba.

**Layout**: D 8 + 4 columnas con la columna lateral fija al desplazar; T y M una columna, acción visible al inicio y repetida al final.

**Estados**
- Carga: renderizado en servidor; sin skeleton salvo el bloque de docentes si se carga aparte.
- No encontrado o en borrador: vista 404 (un curso en borrador no existe para el público).
- Contenido faltante: bloques opcionales sin datos no se muestran; portada faltante con portada tipográfica.

### P-05 Instructores y P-06 Perfil de instructor

- P-05: `h1`, lista en grilla sin tarjetas (avatar de 96 px, nombre `h4`, especialidad `body-sm`), 2 columnas en M, 3 en T, 4 en D. Solo docentes con perfil publicado. **[Consulta]** si el docente decide publicar su perfil o lo decide el administrador.
- P-06: avatar, nombre `h1`, especialidad, biografía en columna editorial, cursos publicados que dicta (tarjetas). Datos faltantes omitidos; sin redes sociales salvo que el perfil las tenga cargadas.
- Estados: vacío en P-05 implica quitar la sección de la navegación; P-06 inexistente o no publicado da 404.

### P-07 Preguntas frecuentes

`h1`, buscador interno opcional solo si hay más de 15 preguntas, grupos con `h2` y acordeones (componente 22). Contenido provisto por la academia. Datos estructurados `FAQPage`. Si no hay preguntas cargadas, la página no se publica.

### P-08 Contacto

**[Consulta]** si es un formulario que envía correo (requiere servicio de correo, protección contra automatización y aviso de tratamiento de datos según Ley 25.326, Propuesta §09) o solo datos de contacto. Si es formulario: nombre, correo, curso de interés (opcional, select), mensaje, aceptación de la política de privacidad; estados de envío (carga en botón), error en línea conservando lo escrito y éxito con pantalla de confirmación "Recibimos tu consulta" (sin prometer plazos no definidos).

### P-09 Validación de certificado (pública)

**Objetivo**: verificar que un certificado es auténtico (Propuesta §04, "Certificados").

**Jerarquía**: `h1` "Validar un certificado", texto breve, campo "Código del certificado" en `code` con botón "Validar". Acceso directo por URL con el código (el certificado puede incluir un enlace o QR; **[Consulta]** a `architect`).

**Estados**
- Carga: botón en estado de carga.
- Válido: alerta de éxito "Certificado válido" y `dl` con los datos que se definan como públicos (nombre del titular, curso, fecha de emisión, código). **[Consulta]** qué datos se exponen (Propuesta §13, "datos a validar"; minimización por Ley 25.326).
- No encontrado: alerta de error "No encontramos un certificado con ese código. Revisá que esté completo." Mensaje idéntico para formato inválido y código inexistente.
- Error de servicio: "No se pudo validar en este momento. Intentá de nuevo."
- Límite de intentos (si `backend-security` lo aplica): mensaje con tiempo de espera.
- Layout: columna centrada de 560 px en todos los tamaños.

---

## 3. Autenticación

Layout común: página dividida en D (columna izquierda `inverse` con el nombre de la academia y una línea institucional; columna derecha `canvas` con el formulario de 400 px); T y M solo el formulario centrado con el nombre arriba. Sin navegación del sitio salvo "Volver al sitio".

| Pantalla | Contenido | Estados específicos |
|---|---|---|
| A-01 Ingresar | Correo, contraseña (componente 5), "¿Olvidaste tu contraseña?", "Ingresar", enlace a registro si el registro es abierto | Error de credenciales genérico ("Correo o contraseña incorrectos") sin revelar si el correo existe; límite de intentos con tiempo de espera; cuenta desactivada con mensaje neutro y vía de contacto; desafío contra automatización si se activa |
| A-02 Registro | Nombre, apellido, correo, contraseña, aceptación de términos y privacidad | **[Consulta]** si el registro es abierto o solo por alta del administrador (Propuesta §13, "Modalidad de acceso"). Éxito: pantalla "Revisá tu correo para confirmar la cuenta" |
| A-03 Recuperar contraseña | Correo | Éxito siempre igual exista o no la cuenta: "Si el correo está registrado, te enviamos instrucciones" |
| A-04 Nueva contraseña | Nueva contraseña con requisitos | Enlace vencido o inválido: mensaje y acción "Pedir un enlace nuevo"; éxito: redirección a ingresar con toast |
| A-05 Verificación en dos pasos | Código (componente 6), "Usar un código de recuperación" si existe | Código incorrecto en línea; límite de intentos |
| A-06 Configurar 2FA | Pasos numerados: escanear QR (con clave en texto `code` como alternativa accesible), ingresar código, guardar códigos de recuperación | Obligatorio para administradores y docentes con privilegios administrativos (Propuesta §09): no se puede omitir ni salir a otra sección hasta completarlo. Opcional para alumnos desde C-08 |

Los métodos de 2FA y sus pasos exactos los define `backend-security`; esta tabla define solo la presentación.

---

## 4. Campus del alumno

### 4.1 Layout y navegación

- Barra lateral (componente 19) con: Inicio · Mis cursos · Certificados · Mensajes (con no leídos) · y abajo el usuario (Mi perfil, Cerrar sesión). Enlace "Sitio de la academia" al pie de la barra.
- Fondo `subtle`; contenido en el contenedor de 1200 px.
- La vista de lección usa un layout propio de foco: la barra lateral general se reemplaza por el temario del curso (sección C-04).
- Las tres preguntas del alumno guían cada pantalla: **qué estudio** (curso y módulo visibles), **dónde quedé** (última lección y progreso), **qué sigue** (siguiente actividad como acción primaria).

### C-01 Inicio (panel personal)

**Jerarquía**
1. Saludo con el nombre real del alumno (`h1`, "Hola, {nombre}").
2. **Continuar**: bloque principal (sin tarjeta, con separador) con el último curso activo: `overline` "CONTINUÁ DONDE QUEDASTE", nombre del curso, módulo y lección exactos, barra de progreso del curso, acción primaria "Continuar lección" que abre la lección y la posición guardada (si el reproductor lo permite).
3. **Qué sigue**: siguiente actividad pendiente del curso (próxima lección o cuestionario disponible), y el enlace a la clase en vivo si el curso tiene uno publicado (enlace externo a Zoom o Meet, con la fecha y hora solo si el docente las cargó; sin calendario, Propuesta §12).
4. **Mis cursos**: lista breve (máximo 4) con nombre, progreso y acción; enlace "Ver todos".
5. **Mensajes sin leer**: cantidad y las 3 últimas conversaciones, si hay.

**Layout**: D bloques 2 y 3 en dos columnas (8 + 4); T y M apilados, "Continuar" primero.

**Estados**
- Carga: skeleton de "Continuar" (título, barra, botón) y de la lista.
- Vacío sin cursos: estado vacío "Todavía no tenés cursos habilitados. Cuando la academia te inscriba, vas a verlos acá." (con vía de contacto si existe).
- Vacío con cursos sin empezar: "Continuar" se convierte en "Empezá {curso}" con la primera lección.
- Curso completado: el bloque muestra "Completaste {curso}" con acceso al certificado si fue emitido.
- Error: alerta en línea por bloque.

### C-02 Mis cursos

`h1`, pestañas o filtro "En curso / Completados / Todos", grilla de tarjetas de curso (componente 40) con progreso y "Continuar" o "Comenzar". Orden por última actividad. Vacío y error como C-01. Un curso desactivado por el administrador no aparece (**[Consulta]** si se muestra como "Acceso finalizado").

### C-03 Curso (resumen)

**Jerarquía**
1. Migas (Mis cursos / {curso}), `h1`, progreso del curso ("9 de 20 lecciones · 45 %").
2. Acción primaria: "Continuar: {lección}" o "Comenzar".
3. Clase en vivo (si existe): alerta informativa con el enlace externo y el texto que haya cargado el docente.
4. Temario completo con avance (componente 23).
5. Lateral (D) o al final (T, M): docentes del curso, "Consultar al docente", cuestionarios del curso con su estado, certificado (estado: "Disponible al aprobar" / "Emitido · Ver certificado").

**Estados**
- Carga: skeleton del encabezado y del temario.
- Sin acceso (no inscripto o inscripción desactivada): vista 403 "No tenés acceso a este curso." con enlace a Mis cursos. No se filtra ningún título de lección.
- Curso sin contenido publicado: "El docente todavía no publicó lecciones en este curso."
- Error: alerta en línea con "Reintentar".

### C-04 Lección

**Objetivo**: aprender sin distracciones.

**Layout**
- D: temario del curso a la izquierda (300 px, colapsable), contenido en el centro (hasta 960 px). Encabezado superior compacto con "← {curso}", progreso del curso y el menú de usuario.
- T: temario oculto en un panel lateral abierto con "Temario"; contenido a ancho completo.
- M: contenido a ancho completo; video de borde a borde; barra inferior fija con "Anterior", "Temario" y "Siguiente".

**Jerarquía del contenido**
1. `overline` "MÓDULO 02 · LECCIÓN 04", `h1` con el título.
2. Recurso principal según tipo: reproductor (componente 31), visor o descarga de PDF/documento/presentación, imagen con `alt`, enlace externo destacado.
3. Acciones: "Marcar como completada" o indicación de avance automático (regla a definir), "Consultar al docente" (abre redacción con curso y lección asociados).
4. Descripción de la lección (`body-lg`, 68ch).
5. Materiales descargables (componente 32).
6. Navegación "Lección anterior" / "Siguiente lección" con títulos.

**Estados**
- Carga: skeleton del recurso principal (bloque 16:9) y del texto; el temario se mantiene si ya estaba cargado.
- Video con error o enlace vencido: estado del reproductor (componente 31).
- Lección sin recurso principal: se muestra solo la descripción y los materiales.
- Lección completada: badge "Completada" junto al título; toast "Lección completada" al marcarla y la acción primaria pasa a "Siguiente lección".
- Última lección del curso: "Siguiente" se reemplaza por el cuestionario pendiente o por "Volver al curso".
- Sin acceso: 403 como C-03.

### C-05 Cuestionario

Tres vistas:
1. **Presentación**: `h1`, `dl` con cantidad de preguntas, tiempo límite, intentos usados y disponibles, nota mínima de aprobación (Propuesta §04). Mejor resultado previo si existe. Acción "Comenzar intento" con diálogo de confirmación si hay tiempo límite. Sin intentos disponibles: alerta "Usaste todos los intentos" y la acción no se muestra.
2. **En curso**: temporizador fijo (componente 34), indicador "Pregunta 3 de 10", preguntas como `fieldset` (componente 10). **[Consulta]** si se muestran todas en una página o una por vez; propuesta de diseño: una por vez en M, todas en una página con índice lateral en D y T. Guardado de respuestas en el servidor con indicador discreto "Respuestas guardadas". Pérdida de conexión: alerta de advertencia persistente "Sin conexión. Tus respuestas se guardarán al reconectar" (solo si `architect` implementa ese comportamiento; si no, el mensaje indica el riesgo real). Entrega con diálogo de confirmación (componente 26).
3. **Resultado**: alerta de éxito "Aprobaste" o de error "No alcanzaste la nota mínima" con la nota, la nota mínima, intentos restantes y la acción siguiente real (certificado emitido, nuevo intento, volver al curso). Revisión de respuestas solo si se define.

**Estados**: carga con skeleton de preguntas; error al enviar con alerta persistente y reintento sin perder respuestas; doble envío bloqueado; cuestionario no disponible (curso sin acceso) 403.

### C-06 Certificados

`h1`, lista (no tarjetas) con curso, fecha de emisión, código en `code`, acciones "Ver" y "Descargar PDF" (si se genera PDF; **[Consulta]** a `architect`), y "Copiar enlace de validación" con toast. Vista de certificado: documento horizontal A4 con el modelo institucional (nombre de la academia, titular, curso, fecha, código, enlace de validación, retícula de líneas finas como único motivo); el diseño definitivo espera la identidad oficial (DV-09). Vacío: "Todavía no tenés certificados. Se emiten automáticamente al aprobar un curso."

### C-07 Mensajes

Componente 42. `h1` "Mensajes", filtro "Sin leer / Todos", botón "Nueva consulta" (elige curso y, opcionalmente, lección; destinatario: docentes del curso). Vacío: "No tenés consultas. Podés escribir a tus docentes desde cualquier curso o lección." Error de envío conservando el texto. Aviso de que el docente recibe la notificación por correo (Propuesta §04).

### C-08 Mi perfil y seguridad

Secciones con `h2` y separadores: Datos personales (nombre, correo; edición según reglas de `backend-security`), Contraseña, Verificación en dos pasos (opcional para alumnos: estado y "Activar" / "Desactivar"). Éxito con toast por sección; errores en línea.

---

## 5. Administración académica

### 5.1 Layout y navegación

- Barra lateral con grupos. Densidad alta, fondo `subtle`, contenido fluido hasta 1440 px, tablas como componente principal.
- **Administrador** (Propuesta §07: unifica superadministrador y administrador académico):
  - General: Panel
  - Académico: Cursos · Inscripciones
  - Personas: Alumnos · Docentes · Administradores
  - Comunicación: Mensajes
  - Seguimiento: Reportes · Registro de acciones
- **Docente** (acceso limitado a sus cursos, Propuesta §04 "Docentes"): Panel · Mis cursos · Consultas · Mi perfil público. No ve usuarios, reportes globales ni registro de acciones. **[Consulta]** si el docente opera dentro de este mismo entorno con navegación reducida (propuesta de diseño) o en un "panel docente" separado.
- Indicador de entorno: la barra superior muestra "Administración" en `overline` para que nunca se confunda con el campus.
- Mobile: usable para consultas y acciones puntuales (revisar consultas, activar o desactivar usuarios); la edición de cursos se optimiza para T y D, pero funciona en M con formulario en una columna.

### AD-01 Panel

- Administrador: indicadores numéricos reales (componente 41): alumnos activos, cursos publicados, inscripciones activas, certificados emitidos, consultas sin responder. Debajo, dos listas: "Consultas sin responder" y "Últimas acciones administrativas" (5 filas, enlace al registro completo). **[Consulta]** a `product-analyst` cuáles indicadores componen el panel (Propuesta §04: "indicadores generales").
- Docente: "Mis cursos" (lista con alumnos inscriptos y estado), "Consultas sin responder".
- Estados: skeleton de indicadores y listas; ceros reales como "0"; error por bloque.

### AD-02 Cursos (listado)

Encabezado con "Crear curso" (solo administrador; **[Consulta]** si el docente puede crear cursos o solo editar los asignados). Filtros: estado (Borrador / Publicado), docente. Tabla: nombre, estado (badge), docentes, inscriptos, última modificación, acciones. Vacío primer uso: "Todavía no hay cursos. Crear curso".

### AD-03 Editor de curso

**Navegación interna** (pestañas como rutas, componente 21): Datos · Temario · Docentes · Clase en vivo · Cuestionarios · Inscriptos.

**Layout**: D columna principal de 720 px y lateral de 280 px fijo con estado (badge), "Guardar", "Vista previa" (abre la vista del alumno en modo lectura) y "Publicar" / "Volver a borrador" con confirmación. T y M: lateral pasa a una barra superior fija con estado y acciones principales.

- **Datos**: título, resumen, descripción, portada (carga de imagen con `alt` obligatorio), atributos del curso definidos por `product-analyst`.
- **Temario**: módulos y lecciones en lista con "Agregar módulo", "Agregar lección", reordenamiento con botones "Subir" / "Bajar" (arrastre opcional adicional). Cada lección se edita en una vista propia: título, tipo, recurso principal (carga de video a Bunny con estados de componente 35; PDF, documento, presentación, imagen; enlace externo), descripción, materiales, estado. Publicar una grabación de clase en vivo es crear una lección de video (Propuesta §04).
- **Docentes**: asignación con combobox (componente 8), solo administrador.
- **Clase en vivo**: URL de Zoom o Meet y texto opcional; validación de formato de URL.
- **Cuestionarios**: lista y acceso a AD-04.
- **Inscriptos**: tabla de alumnos inscriptos con progreso y estado; "Inscribir alumno" (panel lateral con combobox), solo administrador.

**Estados**: guardado con estado de carga y toast; cambios sin guardar con confirmación al salir; validación al publicar ("Para publicar, el curso necesita al menos una lección publicada" si se define esa regla) mostrada como alerta en línea con enlaces; error de carga de archivo por ítem.

### AD-04 Editor de cuestionario

Configuración arriba en `dl` editable: intentos permitidos, tiempo límite, nota mínima (Propuesta §04). Preguntas en lista numerada; cada pregunta: tipo (opción múltiple o verdadero/falso), enunciado, opciones con marca de correcta (radio o checkbox según si admite varias correctas; **[Consulta]**), "Agregar opción", reordenar con botones. Vista previa como la ve el alumno. Advertencia si se edita un cuestionario que ya tiene intentos registrados (**[Consulta]** regla de integridad a `architect`).

### AD-05 Personas (Alumnos, Docentes, Administradores)

Tabla por rol con buscador (nombre o correo), filtro de estado (Activo / Inactivo), columnas: nombre, correo, estado, cursos (alumnos y docentes), 2FA (administrativos), alta, acciones. Acción "Agregar {rol}" (formulario de alta en página propia o panel lateral). Vacío y sin resultados diferenciados.

### AD-06 Ficha de usuario

Encabezado con nombre, rol (badge), estado (badge) y acciones "Editar", "Activar" / "Desactivar" (con confirmación), "Enviar mensaje". Secciones:
- Datos (`dl`).
- Alumnos: cursos inscriptos con progreso por curso, intentos de cuestionarios y certificados (progreso individual, Propuesta §04 "Alumnos"); "Inscribir en un curso".
- Docentes: cursos asignados y perfil público.
Éxito con toast; desactivación refleja el badge al instante.

### AD-07 Inscripciones

Listado de inscripciones (alumno, curso, fecha, estado, progreso) con filtros por curso y estado, y "Nueva inscripción" (alumno + curso con combobox). Inscripción duplicada: error en línea "{alumno} ya está inscripto en {curso}". Se envía el correo de inscripción (Propuesta §04, "Comunicación"); el toast lo confirma solo si el servidor lo confirma.

### AD-08 Mensajes y consultas

Componente 42 con densidad de administración. Docente: consultas de alumnos de sus cursos, filtro por curso y "Sin responder". Administrador: además, "Nuevo mensaje" a cualquier usuario (combobox). Vacío: "No hay consultas pendientes."

### AD-09 Reportes

Pestañas: "Por curso" y "Por alumno" (Propuesta §04, "Reportes").
- Por curso: tabla con curso, inscriptos, completaron, progreso promedio; acceso al detalle con la tabla de alumnos del curso y su progreso.
- Por alumno: buscador y tabla con cursos y progreso.
- Sin gráficos ni exportación en Fase 1 (exportación a Excel es Fase 2). Ceros reales visibles. Vacío: "Todavía no hay datos de progreso. Los reportes se completan a medida que los alumnos avanzan."

### AD-10 Registro de acciones

Tabla de solo lectura: fecha y hora (`tabular-nums`, zona horaria indicada), usuario, acción, recurso afectado, resultado. Filtros por usuario, tipo de acción y rango de fechas. Paginación en servidor. Sin acciones de edición ni borrado. Detalle en panel lateral con los datos que `backend-security` decida exponer. Solo administrador.

### AD-11 Perfil público del docente

Formulario: foto (con recorte cuadrado), nombre visible, especialidad, biografía, publicación del perfil (**[Consulta]** quién la decide). Vista previa de cómo se ve en P-06.

---

## 6. Vistas de sistema (todos los entornos)

| Vista | Contenido | Acción |
|---|---|---|
| 404 | `overline` "ERROR 404", `h1` "No encontramos esta página" | Volver al inicio del entorno |
| 403 | `h1` "No tenés acceso a esta sección" | Volver al inicio del entorno; ingresar con otra cuenta |
| 500 | `h1` "Algo salió mal", texto sin detalles técnicos | Reintentar; volver al inicio |
| Sesión vencida | Alerta y redirección a ingresar conservando la ruta de retorno | Ingresar |
| Mantenimiento | Solo si `architect` lo prevé | — |

Diseño: columna centrada de 560 px dentro del layout del entorno (con su navegación cuando la sesión lo permite).

---

## 7. Entorno práctico de ciberseguridad (previsión de Fase 3)

> **PREVISIÓN, no se diseña ni implementa en Fase 1.** Propuesta §03 y §04 ("Laboratorios", Fase 3) e instrucciones del director: infraestructura separada, sin laboratorios reales hasta tener diseño de aislamiento, amenazas, recursos y costos.

- En Fase 1 no aparece ningún enlace, ítem de navegación ni "próximamente" del entorno práctico (`CLAUDE.md` §8).
- Lineamientos para cuando se diseñe:
  - Mismo sistema de diseño; layout propio de foco de pantalla completa (consigna a la izquierda, área de trabajo a la derecha en D).
  - Indicador permanente de entorno aislado y del tiempo restante de la sesión (reutiliza el temporizador, componente 34).
  - Terminal con superficie `inverse`, tipografía Mono, contraste verificado sobre `ink-950`.
  - Estados propios a especificar: aprovisionando entorno, listo, sesión por vencer, destruido, error de infraestructura, cupo agotado.
  - Catálogo de desafíos con filtros por temática y dificultad (componentes 13 y 40) y validación de resultados tipo CTF.
- El enlace desde el campus se agregará cuando exista el servicio.

---

## 8. Consultas abiertas

Para `product-analyst` (alcance y contenido):
1. P-02: página propia o sección de la página principal.
2. P-03 y AD-03: facetas de filtro del catálogo y atributos del curso (categoría, nivel, duración, modalidad).
3. P-04: qué acción ve un visitante en la ficha de curso sin pagos ni autoinscripción.
4. A-02: registro abierto o alta solo por administrador.
5. P-08: formulario de contacto (con correo y protección contra automatización) o solo datos.
6. P-05 / AD-11: quién decide la publicación del perfil del docente.
7. AD-01: lista de indicadores del panel.
8. C-05: revisión de respuestas tras el intento; una pregunta por vez o todas; opciones con varias correctas; extensión de tiempo como ajuste de accesibilidad.
9. C-04: avance de lección automático o manual.
10. AD-02: si el docente puede crear cursos.
11. C-02: cómo se muestra un curso con inscripción desactivada.
12. Páginas legales (privacidad, términos), necesarias por Ley 25.326 (Propuesta §09): confirmar si están en alcance y quién provee el texto.

Para `architect` / `backend-security`:
13. P-09 y C-06: datos públicos del certificado, formato (PDF o HTML imprimible) y QR o enlace.
14. Entorno del docente: dentro de administración con navegación reducida o panel separado.
15. C-05: guardado de respuestas en curso y comportamiento ante pérdida de conexión.
16. AD-04: edición de cuestionarios con intentos ya registrados.
