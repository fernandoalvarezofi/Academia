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
| Tema (`sistema-de-diseno.md` §2) | Oscuro | Claro de trabajo (`data-theme="light"`) | Claro de trabajo (`data-theme="light"`) |
| Fondo de página | `canvas` con bandas `subtle` | `subtle`, contenido en `surface` | `subtle`, contenido en `surface` |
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
- Ritmo: secciones separadas por espacio y por alternancia `canvas` / `subtle` en tema oscuro, no por tarjetas.
- Pie sobre `canvas` (componente 45) con enlace a "Validar un certificado".
- Estructura para buscadores (Propuesta §04): un `h1` por página, títulos y descripciones por página, URL legibles, datos estructurados (`Course`, `FAQPage`, `BreadcrumbList`, `Person` para instructores) y mapa del sitio. Implementación técnica de `frontend`.
- **Actualización (portal ampliado):** la navegación de esta sección queda reemplazada por §2.2 y la jerarquía de P-01 por `home.md`. P-03 queda subsumida por P-10 (los cursos sin programa se listan en "Cursos y seminarios"); P-04 se mantiene como ficha de curso, enlazada desde la ficha de programa P-11; P-05 queda reemplazada por P-12 (ver §2.3).

### 2.2 Navegación principal del portal ampliado

**Encabezado (componente 18)**, de izquierda a derecha:

| Posición | Elemento | Tipo | Contenido |
|---|---|---|---|
| Izquierda | "Academia de Ciberseguridad." en texto, nombre provisional (DP-01, DV-21) | Enlace a la home | — |
| Centro | Programas | Botón de menú (disclosure) | Panel de dos listas: **Oferta** (Programas académicos · Diplomaturas y especializaciones · Cursos y seminarios, RF-PRO-03) y **Áreas** (áreas visibles, RF-ARE-02) |
| Centro | Institución | Botón de menú (disclosure) | La academia · Autoridades académicas · Cuerpo docente · Convenios y certificaciones |
| Centro | Noticias e investigaciones | Enlace | P-15 |
| Centro | Contacto | Enlace | P-08 |
| Derecha | Ingresar | Botón secundario `md` | A-01. Con sesión: "Ir al campus" o "Ir a administración" según el rol |
| Derecha | Inscripciones | Botón primario `md` | P-17. Si no hay inscripciones abiertas, la página sigue existiendo con su estado vacío |

Reglas:
- Solo se muestran ítems y opciones de menú con contenido publicado (tipos y áreas sin programas, páginas institucionales sin contenido aprobado y noticias vacías se ocultan).
- Menús: `button` con `aria-expanded` y `aria-controls`, se abren con clic, Enter o Espacio (no solo con hover), Escape cierra y devuelve el foco, clic fuera cierra. Panel `canvas` con `shadow-popover`, `radius-lg`; Programas en dos columnas de 240 px con títulos `overline`.
- Sección actual: `aria-current="page"` en el enlace o en el ítem del menú, e indicador inferior de 2 px `fg-accent` en el disparador del grupo.
- Sobre la cabecera petróleo de la home, el encabezado usa texto blanco y foco cian; en el resto de las páginas, `canvas` (ver `home.md` H-00).
- T y M (< 1024 px): botón "Menú" que abre un panel a pantalla completa con los grupos como acordeones (`h3`), enlaces directos debajo, y al pie "Ingresar" e "Inscripciones" a ancho completo. Foco atrapado y Escape cierra.
- Migas de pan (componente 20) en todas las páginas internas de segundo nivel o más del portal: fichas de programa, perfiles de docente, detalle de noticia. Esto amplía la regla del componente 20 (ver consultas de §8).
- Pie: columnas de `home.md` H-08 en todas las páginas públicas.

- Preguntas frecuentes (RF-INS-01) se accede desde el pie y desde el panel móvil, como enlace directo.

Rutas sugeridas (las define `architect`/`frontend`): `/programas`, `/programas/diplomaturas-y-especializaciones`, `/programas/cursos-y-seminarios`, `/areas/{slug}`, `/programas/{slug}`, `/cursos/{slug}`, `/docentes`, `/docentes/{slug}`, `/autoridades`, `/convenios-y-certificaciones`, `/noticias`, `/noticias/{slug}`, `/inscripciones`, `/registro`.

### P-01 Página principal

> Reemplazada por `home.md`. Lo que sigue queda como antecedente.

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

### 2.3 Portal ampliado (pantallas nuevas)

> **Alcance:** incorporado a la Fase 1 por ADR 0008 (requisitos en `docs/requisitos/ampliacion-fase-1.md`: RF-PRO, RF-ARE, RF-INS, RF-PUB, RF-SOL, RF-REG, RF-HIS; alternativas provisionales DP-18 a DP-22). Si los requisitos difieren de este documento, prevalecen ellos.

Patrones comunes a las páginas institucionales:
- Encabezado de página público: migas (si aplica), `overline`, `h1`, introducción `body-lg` en 56ch. Padding superior 64 px (M 48).
- Contenido real provisto por la institución. Página sin contenido aprobado: no se publica ni se enlaza (`sistema-de-diseno.md` §12).
- Personas: solo datos que la institución confirme y que cada persona autorice a publicar (Ley 25.326). Foto real o iniciales.

#### P-10 Programas académicos (listado)

**Objetivo**: encontrar un programa por tipo o área. Subsume P-03 (catálogo de cursos). Una misma plantilla sirve a las tres secciones de RF-PRO-03.

**Jerarquía**
1. Migas, `h1` según la sección ("Programas académicos", "Diplomaturas y especializaciones", "Cursos y seminarios") e introducción breve.
2. Navegación segmentada entre las tres secciones (enlaces con `aria-current`, estilo de pestañas, componente 21). Cada una es una URL propia con título y meta descripción (RF-CAT-09).
3. Buscador (componente 12) y filtros (componente 13): Tipo (dentro de la sección: por ejemplo, Diplomatura / Especialización), Área, Estado de inscripción (Abierta / Cerrada), Modalidad (solo si el dato existe en al menos un programa). Los filtros se combinan con la búsqueda (RF-ARE-02).
   - En "Cursos y seminarios" se listan también los cursos publicados sin programa (DP-18), con tarjeta de curso (componente 40) que enlaza a P-04.
4. Cantidad de resultados ("8 programas", `aria-live`).
5. Grilla de tarjetas (componente 40, variante programa): portada 16:9, `overline` con tipo y área ("DIPLOMATURA · PROTECCIÓN DE DATOS PERSONALES"), título `h4`, resumen de una línea, metadatos en Geist Mono `caption` (duración · inicio · modalidad, solo los cargados), badge de inscripción (componente 30: "Inscripción abierta" éxito / "Inscripción cerrada" neutro).
6. Paginación (componente 17) a partir de 12 resultados.

**Layout**: D filtros en columna de 240 px y grilla de 3 columnas (2 en `lg`); T segmentado con desplazamiento horizontal, botón "Filtros (n)" con panel lateral y grilla de 2; M una columna, segmentado desplazable y botón de filtros fijo bajo el buscador.

**Estados**
- Carga: skeleton de 6 tarjetas; el segmentado y el `h1` se renderizan en el servidor.
- Vacío sin programas publicados en la sección: estado vacío "Todavía no hay {diplomaturas ni especializaciones} publicadas." con enlace a "Programas académicos" (o a Contacto si no hay ninguno). La página existe siempre (RF-PRO-03).
- Vacío por filtros: "No hay programas que coincidan con los filtros." y "Limpiar filtros".
- Error: alerta en línea "No se pudo cargar la oferta académica. Reintentar".

#### P-10b Página de área

**Objetivo**: ver la oferta de un área temática (RF-ARE-02).

**Jerarquía**: migas (Programas / Áreas / {área}); encabezado con índice mono del área y `h1` con el nombre (componente 47, variante de un solo elemento) y la descripción del área si existe; luego la grilla de P-10 con programas y cursos publicados del área, filtros de tipo y estado de inscripción.

**Layout**: D encabezado 4 + 8; T y M encabezado apilado, bloque a 16:9.

**Estados**: área sin oferta publicada: estado vacío "Todavía no hay programas publicados en esta área." con enlace a Programas académicos. Área oculta o inexistente: 404. Carga y error como P-10.

#### P-11 Ficha de programa

**Objetivo**: entender el programa y solicitar la inscripción (RF-PRO-04). La ficha de curso P-04 se mantiene y usa el mismo bloque de acción.

**Jerarquía**
1. Migas (Programas / {sección} / {programa}), `overline` con tipo y áreas, `h1`, resumen `body-lg`.
2. Columna lateral (D) o bloque bajo el resumen (T, M): `dl` con tipo, áreas, cantidad de cursos y, si el modelo los incluye (DP-18), duración, carga horaria, modalidad y requisitos; estado de inscripción (badge). Solo filas con dato. Sin precios ni aranceles. **Bloque de acción** según la sesión:
   - Visitante, inscripción abierta: "Solicitar inscripción" (primario `lg`) que lleva a A-01 con enlace a A-02 y ruta de retorno a esta ficha (RF-SOL-01).
   - Alumno con correo verificado, inscripción abierta: "Solicitar inscripción" abre el diálogo de solicitud (P-17b).
   - Alumno con correo sin verificar: alerta informativa "Verificá tu correo para solicitar la inscripción." con "Reenviar enlace".
   - Solicitud pendiente: badge "Solicitud pendiente" y enlace "Ver mis solicitudes" (C-10).
   - Ya inscripto: "Ir al campus" (primario).
   - Inscripción cerrada: badge "Inscripción cerrada" y enlace "Consultar" a Contacto. Sin botón que no haga nada.
3. Navegación interna por anclas, fija bajo el encabezado en D y T (componente 21 en variante de anclas): Presentación · Plan de estudios · Docentes · Certificación · Admisión. Solo anclas con contenido; en M se omite.
4. Presentación: descripción, objetivos y destinatarios (columna de 720 px, `h2` por bloque).
5. Plan de estudios: lista ordenada de los cursos publicados del programa (RF-PRO-01, RF-PRO-04): número en `overline`, nombre `h3` con enlace a la ficha de curso P-04, resumen de una línea y duración si existe. Sin contenido restringido.
6. Docentes de esos cursos: avatar 64 px, nombre `h4` con enlace a P-06, especialidad y cursos que dicta en el programa en `caption`.
7. Certificación: qué certificado emite la academia, con enlace a "Validar un certificado". Si el programa tiene aval o convenio, se nombra con su alcance real y enlace a P-14. **No se usa la palabra "oficial" ni "acreditado" salvo que la institución documente ese reconocimiento** (Propuesta §12, "Acreditaciones externas").
8. Admisión: requisitos y documentación, como lista.
9. Preguntas frecuentes del programa (si existen).
10. Repetición de la acción al final de la página (T y M).

**Layout**: D 8 + 4 columnas con lateral fijo al desplazar; T y M una columna.

**Estados**
- Renderizado en servidor; skeleton solo en bloques cargados aparte.
- Programa inexistente o en borrador: 404.
- Bloques opcionales sin datos: no se muestran.
- Datos estructurados `Course` (o `EducationalOccupationalProgram` si `frontend` lo valida) y `BreadcrumbList`.

#### P-12 Cuerpo docente (reemplaza P-05) y P-06 Perfil docente

- P-12: `h1` "Cuerpo docente", filtro opcional por área (solo si hay más de 12 docentes). Grilla sin tarjetas: avatar de 96 px, nombre `h4`, especialidad `body-sm` `fg-secondary`, áreas en `caption`. 2 columnas en M, 3 en T, 4 en D. Orden alfabético por apellido. Vacío: la página no se publica. Carga: skeleton de 8 personas.
- P-06 (ampliado): avatar 128 px, nombre `h1`, especialidad, biografía en columna editorial; además, formación (lista), programas en los que participa con su rol ("Coordinación", "Docente") como lista con enlaces. Sin redes salvo que estén cargadas. Inexistente o no publicado: 404.

#### P-13 Autoridades académicas

**Objetivo**: mostrar quién conduce la institución.

**Jerarquía**: `h1` "Autoridades académicas", introducción opcional. Lista ordenada por jerarquía que defina la institución:
- Primer nivel (dirección general): fila destacada a ancho completo con foto 160 px (o iniciales), cargo en `overline`, nombre `h2`, reseña `body` de hasta 3 líneas y enlace "Ver perfil" si también es docente.
- Resto: lista en dos columnas (D) con separadores `line`; foto 96 px, cargo en `overline`, nombre `h3`, reseña breve.
- Agrupación opcional con `h2` por órgano (por ejemplo, "Dirección", "Coordinación académica") si la institución la provee.

**Layout**: D dos columnas a partir del segundo nivel; T y M una columna.

**Estados**: página estática. Sin contenido confirmado, no se publica. Cargos vacantes no se muestran. Los nombres relevados en fuentes públicas no se publican hasta su confirmación (`relevamiento-cliclex.md`).

#### P-14 Convenios y certificaciones

**Objetivo**: mostrar alianzas reales y explicar qué certifica la academia.

**Jerarquía**
1. `h1` "Convenios y certificaciones", introducción.
2. `h2` "Convenios": grilla de celdas compartiendo líneas de 1 px `line` (retícula tipo tabla, no tarjetas separadas). Cada celda: logo de la institución socia (solo con autorización de uso; si no, el nombre en `h4`), nombre, tipo de convenio (`overline`), descripción breve de alcance, año de firma o vigencia si existe, y enlace "Ver noticia" a P-16 si hay una publicación asociada o enlace externo al sitio de la institución socia (ícono de salida, `rel="noopener noreferrer"`). Filtro por tipo solo si hay más de 12.
3. `h2` "Certificaciones": texto editorial sobre los certificados que emite la academia (propios, con código verificable) y bloque destacado con enlace a P-09 "Validar un certificado". Avales externos solo con documentación y con su alcance literal.
4. Aviso `caption` al pie de la sección de convenios: "Los convenios no implican acreditación oficial de los programas salvo que se indique expresamente." (texto a validar).

**Layout**: celdas 4 columnas en D, 3 en T, 2 en M (en M, sin descripción visible: se muestra en un acordeón por celda si supera 2 líneas).

**Estados**: estático o con datos administrados (**[Consulta]**). Sin convenios confirmados, se muestra solo la sección de certificaciones. Sin ninguna de las dos, no se publica.

#### P-15 Noticias e investigaciones (listado)

**Jerarquía**
1. `h1` "Noticias e investigaciones".
2. Filtro por tipo como navegación segmentada: Todas · Noticias · Investigaciones (URL). Buscador solo con más de 20 publicaciones. Filtro por área opcional.
3. Publicación destacada (la más reciente o la marcada como destacada): imagen 16:9 a 7 columnas, a la derecha `overline` con tipo y fecha, `h2` como enlace, resumen `body-lg`, autores en investigaciones.
4. Lista editorial del resto: filas separadas por `line`; fecha en Geist Mono `caption` (`<time>`), badge de tipo, título `h3` como enlace, resumen de 2 líneas, autores (investigaciones), miniatura 4:3 a la derecha si existe.
5. Paginación (componente 17), 12 por página.

**Layout**: D destacada en 7 + 5; T destacada apilada y lista con miniatura; M lista sin miniaturas salvo la destacada.

**Estados**
- Carga: skeleton de destacada y 5 filas.
- Vacío total: la página no se enlaza; si se accede por URL, estado vacío "Todavía no hay publicaciones."
- Vacío por filtro: "No hay {investigaciones} publicadas." y enlace a "Todas".
- Error: alerta en línea con "Reintentar".

#### P-16 Detalle de noticia o investigación

**Jerarquía**
1. Migas (Noticias e investigaciones / {título abreviado}), `overline` con tipo y fecha, `h1`, bajada `body-lg`.
2. Autores: avatar 32 px y nombre (enlace a P-06 si es docente); en noticias, autor opcional.
3. Imagen principal con epígrafe y crédito (`caption`) si existen.
4. Cuerpo en columna de 720 px con estilos editoriales: `h2`, `h3`, listas, citas (borde izquierdo 2 px `fg-accent`), tablas, figuras con epígrafe, bloques de código en `code` sobre `bg-sunken`, enlaces subrayados.
5. Investigaciones, bloque lateral en D (o al inicio en T y M) con `dl`: autores, fecha de publicación, área, publicación o revista y DOI o enlace externo (si el modelo los incluye). Sin adjuntos descargables en Fase 1 (DP-21).
6. "Copiar enlace" (terciario) con toast "Enlace copiado". Sin botones de redes sociales de terceros.
7. "Publicaciones relacionadas": hasta 3 de la misma área o tipo, con el formato de lista de P-15.

**Layout**: D 8 + 4 (lateral solo en investigaciones; en noticias el cuerpo va centrado en 720 px); T y M una columna.

**Estados**: servidor; inexistente o no publicada: 404. Datos estructurados `NewsArticle` o `ScholarlyArticle` y `BreadcrumbList`. Sin imagen: el encabezado se compone solo con texto (no se usa portada tipográfica).

#### P-17 Inscripciones (solicitud, sin pagos)

**Objetivo**: explicar el proceso y mostrar las ofertas con inscripción abierta (RF-SOL-02). La solicitud se envía desde la ficha, con cuenta de alumno y correo verificado (RF-SOL-01, DP-19). No inscribe automáticamente ni cobra (Propuesta §12).

**Jerarquía**
1. Migas, `h1` "Inscripciones" e introducción.
2. Proceso en pasos numerados (`ol`, `overline` "PASO 1"…): creá tu cuenta y verificá tu correo · elegí un programa o curso con inscripción abierta y enviá la solicitud · la administración la revisa · si se aprueba, recibís un correo y el programa aparece en tu campus. Texto a validar por la institución; sin plazos no definidos.
3. Ofertas con inscripción abierta: lista (no grilla) con tipo en `overline`, nombre `h3` con enlace a la ficha, áreas y la acción del bloque de acción de P-11 según la sesión. Ordenada por tipo y nombre.
4. Columna informativa: "¿Ya tenés cuenta? Ingresá" / "Creá tu cuenta", contacto institucional validado y enlace a Preguntas frecuentes.

**Layout**: D 8 columnas (pasos y ofertas) + 4 (columna informativa); T y M una columna, columna informativa al final.

**Estados**
- Carga: skeleton de 4 filas de ofertas.
- Sin ofertas abiertas: estado vacío "En este momento no hay inscripciones abiertas." con enlaces a Programas académicos y Contacto. Los pasos se siguen mostrando.
- Error: alerta en línea con "Reintentar".

#### P-17b Diálogo de solicitud de inscripción

Diálogo (componente 25, chico) abierto desde el bloque de acción de P-11, P-04 o P-17 por un alumno con correo verificado.
- Título `h3` "Solicitar inscripción a {oferta}". `dl` de solo lectura con nombre y correo de la cuenta (sin campos adicionales hasta que la institución los defina, DP-19) y enlace "Editar mis datos" a C-08.
- Texto: "La administración revisará tu solicitud. Te avisamos por correo cuando se decida." Sin precios.
- Acciones: "Enviar solicitud" (primario) y "Cancelar".
- Envío: botón en carga, doble envío bloqueado.
- Éxito: cierra, toast "Solicitud enviada" y el bloque de acción pasa a "Solicitud pendiente".
- Rechazos del servidor como alerta dentro del diálogo: "Ya tenés una solicitud pendiente para esta oferta.", "Ya estás inscripto en esta oferta." (con "Ir al campus"), "Las inscripciones de esta oferta se cerraron.", límite de solicitudes con tiempo de espera, error genérico "No pudimos enviar la solicitud. Intentá de nuevo."

#### A-02 Registro público de alumnos (actualización)

Alta de cuenta de alumno por autoservicio (confirmado por el director; RF-REG-01 a RF-REG-04).

- Layout de autenticación de §3. Campos (DP-20): nombre, apellido, correo, contraseña con requisitos visibles (componente 5) y aceptación de la política de privacidad (checkbox obligatorio con enlace). Control antiautomatización del proveedor que se defina, validado en servidor.
- Texto bajo el `h1`: "Crear una cuenta no te inscribe en un programa. Después de verificar tu correo, podés solicitar la inscripción." (a validar).
- Si se llegó desde una ficha, la ruta de retorno se conserva durante registro, verificación e ingreso.
- Éxito, exista o no el correo (RF-REG-01): pantalla "Revisá tu correo" con el correo ingresado y "Reenviar enlace" (con límite y respuesta uniforme).
- Errores: validación en línea con resumen de errores; control antiautomatización inválido: "No pudimos verificar que no seas un robot. Intentá de nuevo."; límite de registros: mensaje con tiempo de espera.
- Enlace de verificación vencido o usado: pantalla "Este enlace ya no es válido" con "Pedir un enlace nuevo".
- Ingreso con correo sin verificar: A-01 muestra alerta "Verificá tu correo para ingresar." con "Reenviar enlace" (RF-REG-02).
- Tras verificar e ingresar: C-01 en estado vacío con "Ver programas" e "Inscripciones".
- A-01 muestra "¿No tenés cuenta? Creá una".

---

## 3. Autenticación

Layout común, tema oscuro: página dividida en D (columna izquierda con imagen institucional real velada o halo de acento sobre `canvas`, el nombre de la academia con punto de acento y una línea institucional; columna derecha con el formulario de 400 px en un panel `glass`); T y M solo el formulario centrado con el nombre arriba. Sin navegación del sitio salvo "Volver al sitio".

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

### C-09 Historial académico (portal ampliado)

> Ver nota de alcance de §2.3: el "historial académico completo" figura en Fase 2 en la Propuesta §04.

**Navegación**: ítem "Historial académico" en la barra lateral del campus (lista completa en C-10).

**Objetivo**: ver en un solo lugar todo lo cursado, su resultado y sus certificados.

**Jerarquía**
1. Encabezado de página (componente 44): `h1` "Historial académico", descripción breve.
2. Resumen con indicadores numéricos reales (componente 41): En curso · Aprobados · Certificados emitidos. Cero real como "0".
3. Filtro por estado (En curso / Aprobados / Acceso finalizado / Todos) y por tipo si hay más de uno.
4. Tabla (componente 15), orden por fecha de inscripción descendente. Los programas se muestran como fila de grupo con sus cursos anidados; los cursos sin programa, como filas sueltas. Columnas: nombre (enlace a C-03 si el acceso está vigente), tipo, fecha de inscripción, estado (badge), progreso (cursos: barra con porcentaje; programas: "3 de 5 cursos aprobados", RF-PRO-06), fecha de aprobación, certificado (código en `code` y "Ver", o "—").
5. Detalle expandible por curso (`button` con `aria-expanded`): cada cuestionario con la nota que cuenta (DP-17), nota mínima, intentos usados y resultado (Aprobado / No aprobado).

**Estados de la fila** (componente 30, DP-22): En curso (información), Aprobado (éxito), Acceso finalizado (neutro: inscripción desactivada o curso despublicado; se conserva según DP-16 y RF-HIS-03 y no enlaza al contenido).

**Layout**: D y T tabla completa (en T, columnas fecha de finalización y tipo pasan al detalle); M cada inscripción como fila apilada con nombre, badge, progreso y "Ver detalle".

**Estados**
- Carga: skeleton de indicadores y 5 filas.
- Vacío: "Todavía no tenés actividad académica registrada. Cuando te inscriban en un programa, vas a verlo acá." con "Ver programas".
- Error: alerta en línea con "Reintentar".
- Sin exportación ni constancia descargable (DP-22).
- Vista del administrador: la misma tabla, en solo lectura, como sección "Historial académico" de AD-06 (RF-HIS-02).

### C-10 Mis solicitudes (RF-SOL-05)

**Navegación**: ítem "Solicitudes" en la barra lateral del campus, después de Historial académico, con badge numérico de pendientes. Lista final: Inicio · Mis cursos · Historial académico · Solicitudes · Certificados · Mensajes. C-01 muestra además los programas inscriptos con "{n} de {m} cursos aprobados" (RF-PRO-06) y, si hay solicitudes pendientes, una línea "Tenés {n} solicitudes pendientes" con enlace a C-10.

**Jerarquía**: `h1` "Mis solicitudes"; lista con separadores (no tabla en M): oferta (tipo en `overline`, nombre con enlace a la ficha pública), fecha de envío, estado (badge), y según el estado:
- Pendiente: "Cancelar solicitud" (peligro secundario) con diálogo de confirmación (DP-19).
- Aprobada: fecha de decisión y "Ir al curso" o "Ir al programa".
- Rechazada: fecha de decisión, motivo si se registró (`body-sm` en bloque `bg-sunken`) y "Volver a solicitar" que abre la ficha (DP-19 permite nueva solicitud).
- Cancelada: fecha.

**Layout**: D y T tabla (componente 15) con las mismas columnas; M lista apilada.

**Estados**: carga con skeleton de 4 filas; vacío "No enviaste solicitudes de inscripción." con "Ver inscripciones abiertas"; error en línea con "Reintentar"; cancelación con toast "Solicitud cancelada"; si la solicitud se decidió mientras tanto, alerta "Esta solicitud ya fue {aprobada|rechazada}." y la fila se actualiza.

---

## 5. Administración académica

### 5.1 Layout y navegación

- Barra lateral con grupos. Densidad alta, fondo `subtle`, contenido fluido hasta 1440 px, tablas como componente principal.
- **Administrador** (Propuesta §07: unifica superadministrador y administrador académico):
  - General: Panel
  - Académico: Programas · Cursos · Áreas · Inscripciones · Solicitudes (con badge de pendientes)
  - Portal: Publicaciones · Autoridades · Convenios · Certificaciones
  - Personas: Alumnos · Docentes · Administradores
  - Comunicación: Mensajes
  - Seguimiento: Reportes · Registro de acciones
  - El grupo Portal y los ítems Programas, Áreas y Solicitudes son exclusivos del administrador (RF-PRO-02, RF-ARE-01, RF-INS-06, RF-SOL-03).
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

### 5.2 Administración del portal ampliado

Solo administrador. El docente no ve estos ítems y el servidor deniega el acceso por URL con la vista 403 (la RLS es el control real).

#### Patrón común: listado y editor de contenido

**Listado**
- Encabezado de página (componente 44) con `h1`, cantidad total y acción primaria "Crear {entidad}".
- Barra de filtros sobre la tabla: buscador por nombre o título, filtro de estado y los filtros propios de cada entidad. Filtros reflejados en la URL; "Limpiar filtros" cuando hay alguno activo.
- Tabla densa (componente 15): `body-sm`, filas de 44 px, encabezado `bg-sunken` fijo al desplazar, columnas ordenables donde se indique, paginación en servidor de 20 filas (componente 17). Primera columna con enlace al editor. Última columna: menú de acciones de la fila (componente 24) con Editar, Publicar/Despublicar o Mostrar/Ocultar y, si se define, Eliminar (con confirmación).
- Estados: skeleton de 8 filas; vacío primer uso "Todavía no hay {entidades}. Crear {entidad}"; vacío por filtros "No hay resultados para estos filtros. Limpiar filtros"; error en línea con "Reintentar".
- M: la tabla pasa a lista apilada (título, badge de estado, fecha y menú de acciones).

**Editor**
- Página propia (no diálogo). Migas ({listado} / {nombre} o "Nuevo"). D columna principal de 720 px y lateral fijo de 280 px con: badge de estado, "Guardar" (primario), "Publicar" o "Despublicar" (secundario, con confirmación), "Ver en el portal" (solo si está publicado, abre en otra pestaña) y la última modificación (autor y fecha). T y M: barra superior fija con estado y acciones principales.
- Formulario (componente 14) en secciones con `h2`. Campos obligatorios marcados; ayudas bajo cada campo.
- Texto con formato: editor con barra mínima (negrita, cursiva, enlace, listas, `h2`/`h3`, cita). El contenido se sanea en servidor (RF-INS-06); la vista previa muestra el resultado saneado. El editor de texto concreto lo propone `architect` (dependencia a aprobar).
- Imagen: carga (componente 35) con tipo y tamaño aceptados visibles, `alt` obligatorio, vista previa con la proporción del portal y "Quitar imagen".
- Estados de publicación (componente 30): Borrador (advertencia) / Publicado (éxito); para autoridades y áreas, Oculta (neutro) / Visible (éxito).
- Guardar: botón en carga, toast "Cambios guardados"; validación en línea con resumen de errores arriba; cambios sin guardar con confirmación al salir.
- Publicar con requisitos incompletos: alerta en línea con la lista de lo que falta y enlaces a cada campo; el servidor es quien rechaza.
- Toda acción de estado queda en el registro de acciones (AD-10); el editor no lo muestra salvo la última modificación.
- Orden manual (áreas, autoridades, cursos de un programa): botones "Subir" / "Bajar" por fila con anuncio `aria-live` de la nueva posición ("Movido a la posición 3 de 6"); arrastre solo como alternativa adicional.

#### AD-12 Programas (listado y editor)

- **Listado**: filtros por tipo (Diplomatura, Especialización, Curso, Seminario), área, estado (Borrador / Publicado) e inscripción (Abierta / Cerrada). Columnas: nombre, tipo, áreas, cursos (cantidad; publicados sobre total), estado, inscripción, inscriptos, última modificación. Orden por nombre o modificación.
- **Editor** (pestañas como rutas, componente 21): Datos · Cursos · Inscripción.
  - Datos: nombre, tipo (select obligatorio con los cuatro valores), áreas (combobox múltiple, componente 8, al menos una), resumen, descripción (texto con formato), portada, y los campos adicionales que se confirmen en DP-18.
  - Cursos: lista ordenada de cursos del programa (nombre, estado del curso, docentes) con "Agregar curso" (combobox de cursos existentes; un curso puede estar en varios programas), "Quitar" y "Subir" / "Bajar". Los cursos en borrador se marcan con badge y la ayuda "No se muestra en el portal hasta publicarse". Con inscriptos, agregar un curso muestra la alerta "Los alumnos ya inscriptos no se inscriben automáticamente en este curso." (DP-18).
  - Inscripción: switch "Inscripciones abiertas" (componente 11) con confirmación al cerrar si hay solicitudes pendientes ("Hay {n} solicitudes pendientes; siguen pendientes hasta que se decidan"). Tabla de inscriptos al programa con progreso "{n} de {m} cursos aprobados" e "Inscribir alumno" (panel lateral, RF-PRO-05).
- Despublicar con inscriptos: confirmación que indica que las inscripciones se conservan (DP-18).
- AD-03 Editor de curso suma el mismo switch "Inscripciones abiertas" en una pestaña "Inscripción" y el campo de áreas en Datos.

#### AD-13 Áreas

- Listado único sin paginación (pocas filas): orden manual, nombre, programas y cursos asociados (cantidades), estado (Visible / Oculta), acciones.
- Alta y edición en panel lateral (componente 27): nombre, descripción opcional, visibilidad. Sin imagen (el índice de áreas es tipográfico).
- Ocultar un área con oferta asociada: confirmación "El área deja de mostrarse y de filtrar en el portal. Las ofertas no se modifican."
- Vacío: "Todavía no hay áreas. Crear área". Las áreas relevadas no se precargan (DP-23).

#### AD-14 Publicaciones (noticias e investigaciones)

- **Listado**: filtros por tipo (Noticia / Investigación), estado y área. Columnas: título, tipo, estado, fecha de publicación (o "—" en borrador), última modificación. Orden por fecha de publicación descendente.
- **Editor**: título, tipo (radio), resumen (con contador; se usa como meta descripción), cuerpo (texto con formato), imagen destacada con `alt` y crédito opcional, áreas opcionales, URL legible editable con vista previa de la ruta. Autores y metadatos de investigación solo si el modelo los incluye (DP-21). Al publicar se fija la fecha de publicación y se muestra en el lateral.
- Vista previa: abre la plantilla P-16 con el contenido saneado y un aviso fijo "Vista previa: no publicada".

#### AD-15 Autoridades

- **Listado**: orden manual, foto (avatar 32 px), nombre, cargo, estado (Visible / Oculta), acciones. Sin paginación salvo más de 50.
- **Editor** (página propia): nombre, cargo, foto con recorte cuadrado, reseña (texto breve con contador), perfil docente vinculado opcional (combobox) para mostrar "Ver perfil". Ayuda visible: "Cargá solo datos provistos por la institución y autorizados por la persona." No se muestran ni piden correo ni teléfono (RF-INS-02).

#### AD-16 Convenios

- **Listado**: filtros por estado y por confirmación institucional. Columnas: contraparte, alcance (una línea), reconocimiento oficial (Sí / No), confirmación (badge "Confirmado por la institución" / "Sin confirmar"), estado, última modificación.
- **Editor**: institución contraparte, alcance real (texto con formato), logo con autorización de uso (checkbox "La institución autorizó el uso del logo"; sin marcar, el logo no se publica y el portal muestra el nombre), enlace externo opcional, publicación relacionada opcional (combobox de AD-14), checkbox obligatorio para publicar "Confirmado por la institución".
  - Switch "Describe reconocimiento oficial, aval o acreditación". Al activarlo aparece el campo obligatorio "Referencia al acuerdo institucional" con ayuda que cita la Propuesta §12. Publicar sin esa referencia: alerta en línea y rechazo del servidor (RF-INS-03).
- Publicar sin confirmación: el botón "Publicar" queda activo y al usarlo la alerta explica el requisito.

#### AD-17 Certificaciones (texto institucional)

- Página única de edición: texto con formato de la sección "Certificaciones" de P-14 (RF-INS-04), con vista previa. Alerta informativa fija: "Los certificados son propios de la academia. No menciones reconocimiento oficial salvo los convenios publicados que lo respalden."
- Estado Borrador / Publicado como el patrón común. Sin texto publicado, la sección pública no se muestra.

#### AD-18 Solicitudes de inscripción

- **Listado** (RF-SOL-03): pestañas como filtro de estado con contadores reales: Pendientes (por defecto) · Aprobadas · Rechazadas · Canceladas · Todas. Filtros adicionales: oferta (combobox de programas y cursos), tipo de oferta, rango de fechas. Columnas: alumno (nombre y correo), origen de la cuenta (badge), oferta (tipo en `overline` y nombre), fecha de envío, estado, decidida por y fecha (en decididas), acciones. Orden por fecha de envío ascendente en Pendientes (primero las más antiguas) y descendente en el resto.
- Acciones por fila en Pendientes: "Aprobar" y "Rechazar" directos (componente 48) y enlace al detalle. Sin selección múltiple ni decisiones masivas en Fase 1.
- **Detalle** (página propia o panel lateral de 400 px desde el listado): datos de la cuenta (nombre, correo, origen, correo verificado, fecha de alta), oferta con enlace al editor, inscripciones existentes del alumno en cursos de esa oferta, historial de solicitudes previas del alumno a la misma oferta (con motivo de rechazo si lo hubo), y la barra de decisión (componente 48).
- Aprobación de un programa: el diálogo lista los cursos que se inscriben y los ya inscriptos que se omiten (RF-PRO-05). Éxito: toast "Solicitud aprobada. Se envió el correo de inscripción." solo si el servidor confirma el envío; si el correo falla, alerta de advertencia "La inscripción se registró, pero no se pudo enviar el correo."
- Rechazo: motivo opcional incluido en el correo (DP-19).
- Oferta con inscripciones cerradas: las pendientes se pueden seguir decidiendo; alerta informativa en el detalle.
- Estados del listado: skeleton; vacío en Pendientes "No hay solicitudes pendientes."; vacío total "Todavía no se recibieron solicitudes."; error en línea.
- AD-01 suma el indicador "Solicitudes pendientes" con enlace a este listado (DP-19: aviso por contador, sin correo). AD-05 Alumnos suma la columna y el filtro "Origen" (Registro público / Alta por administración, RF-REG-04).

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
  - Terminal con superficie `media`, tipografía Mono, contraste verificado sobre `media`.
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

Portal ampliado (§2.2, §2.3 y C-09):

Resueltas: alcance (ADR 0008), relación programa-curso (DP-18 provisional), registro público = autoservicio (director), proceso de solicitud (DP-19 provisional), pantallas de administración (§5.2), exportación del historial (DP-22: sin exportación), adjuntos de investigaciones (DP-21: sin adjuntos), migas y variantes nuevas (`componentes.md`).

Pendientes:
17. Editor de texto con formato para AD-12, AD-14, AD-16 y AD-17: dependencia a proponer por `architect`.
18. Campos adicionales de la ficha de programa (duración, carga horaria, modalidad, requisitos) y metadatos de investigaciones (autores, DOI): DP-18 y DP-21.
19. Eliminación de programas, publicaciones, autoridades y convenios: los requisitos solo prevén publicar, despublicar u ocultar; hasta definirlo, el menú de acciones no ofrece "Eliminar".
