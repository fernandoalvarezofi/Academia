# Home del sitio público (P-01)

> **PROVISIONAL.** Reemplaza la versión anterior (identidad Cliclex y ritmo de bloques de color). Lenguaje visual: Venti (lintick.com), producto del responsable (DV-21). Contenido y estructura: Propuesta v1.1 §01 a §05 y §09, y ADR 0008. Se conservan los patrones de la referencia educativa anterior que siguen siendo válidos (vista previa de oferta en el héroe, capturas del producto, áreas navegables, clases en vivo, llamado final, pie completo). Nombre provisional: "Academia de Ciberseguridad" (DP-01). Tokens en `sistema-de-diseno.md`; componentes citados como "componente N" de `componentes.md`.

## 1. Mapa de la home

| # | Sección | Qué comunica | Justificación en la Propuesta | Patrón de Venti adaptado |
|---|---|---|---|---|
| H-00 | Encabezado | Acceso a las secciones del portal | §03 (sitio público); RF-INS-01 | Encabezado translúcido con desenfoque y "Ingresar" como botón claro |
| H-01 | Héroe | Qué es la academia, acción principal, oferta con inscripción abierta | §01 (plataforma propia, oferta formativa), §04 (sitio público y catálogo), ADR 0008 | Héroe a sangre con imagen oscurecida, nombre gigante con punto de acento, bajada y tarjeta de oferta |
| H-02 | Índice de áreas | Áreas temáticas navegables | §04 (catálogo con filtros); RF-ARE-02 | Franja de categorías con nombres grandes, índice monoespaciado y cantidad real (sin desplazamiento automático) |
| H-03 | Buscador y oferta | Buscar y ver programas y cursos | §04 (catálogo con búsqueda; ficha de cada curso), ADR 0008 (programas, diplomaturas, especializaciones, cursos, seminarios) | Buscador de vidrio y "Próximos eventos": encabezado con `overline`, línea y grilla de tarjetas oscuras |
| H-04 | Cuatro entornos | Plataforma integral: sitio, campus, administración y entorno práctico en etapa posterior | §01 ("cuatro entornos integrados"), §03 | "Todo en una sola plataforma": titular centrado y tres o cuatro tarjetas oscuras de borde fino |
| H-05 | Campus | Progreso, retomar donde dejaste, materiales, evaluaciones, mensajería | §03 (campus), §04 (campus del alumno, evaluaciones, mensajería interna) | "Comprá. Mostrá. Listo.": maqueta de dispositivo a la izquierda y lista de filas con etiqueta monoespaciada |
| H-06 | Clases | Clases grabadas con calidad adaptable y protegidas; clases en vivo por Zoom o Meet; grabación como lección | §04 (video y clases en vivo), §12 (sin transmisión ni calendario propios) | Bloque alternado: texto con viñetas en filas y marco de vista del panel |
| H-07 | Certificados verificables | Emisión automática, código único, validación pública | §04 (certificados) | Bloque alternado con marco de vista y formulario funcional |
| H-08 | Seguridad | La plataforma como carta de presentación | §09 | Lista de filas con etiqueta monoespaciada |
| H-09 | Cuerpo docente | Docentes reales | §03 (instructores), §04 (sitio público) | Encabezado de sección con línea y fila de personas |
| H-10 | Noticias e investigaciones | Actividad institucional | ADR 0008 (RF-PUB) | Lista de filas con fecha monoespaciada |
| H-11 | Llamado final | Inscripción | ADR 0008 (RF-SOL), §12 (sin pagos) | Titular pesado con frase en acento y botón |
| H-12 | Pie | Mapa del portal | §03, §04, RF-INS-01 | Pie negro con columnas |

Fuera de la home por alcance (§12 y §05): precios, planes, checkout, apps nativas o botones de tiendas, laboratorios o CTF presentados como disponibles, calendario de clases, comunidad o foros, testimonios y métricas sin respaldo.

## 2. Ritmo y reglas de la página

- Tema oscuro. Fondo `canvas`; bandas alternas en `subtle` para H-04 y H-08.
- Un único acento por pantalla visible: o el botón primario, o la frase destacada, o el punto final. El `overline` de sección en `fg-accent` es la excepción admitida porque es texto pequeño y repetido (como en Venti).
- Alternancia de bloques en H-05 a H-07: imagen a la izquierda, a la derecha, a la izquierda.
- Marcos de vista: placas en tema claro (`data-theme="light"`) con capturas reales del campus y la leyenda "Vista de la plataforma con datos de demostración." Si no hay captura aprobada, el bloque queda solo con el texto a 8 de 12 columnas.
- Ningún dato numérico decorativo: las cantidades (programas por área, inscripciones abiertas) salen de la base.

## 3. Secciones

Contenedor `max-w-site` (1152 px). Breakpoints: **M** < 768 · **T** 768–1023 · **D** ≥ 1024. Textos `[PLACEHOLDER]` a validar (DV-10).

### H-00 Encabezado

- Fijo, 64 px (M 56), `glass-header`, separador inferior `line-subtle`.
- Izquierda: "Academia de Ciberseguridad" en Geist 700, `h4`, tracking -0.03em, con punto final en `fg-accent`. En M: "Academia de Ciberseguridad" en dos líneas de `caption` 700 o el nombre corto que apruebe el responsable.
- Navegación de `entornos-y-pantallas.md` §2.2 con subrayado que se dibuja; sección actual en `fg` 600 con subrayado `fg-accent` de 2 px y chevron de menú en `fg-accent`.
- Derecha: separador vertical `line` y "Ingresar" (componente 1, variante clara: fondo `inverse`, texto `fg-inverse`); "Inscripciones" como secundario con borde `line-strong`. Con sesión: "Ir al campus" / "Ir a administración".
- Solo `fg` y `fg-accent` dentro del encabezado (contraste en el peor caso, `sistema-de-diseno.md` §3.4).

### H-01 Héroe

**Fondo:** a sangre bajo el encabezado, alto mínimo 640 px (M 560). Imagen institucional real (clase, docente, laboratorio de la institución) con el velo de héroe; sin imagen, héroe tipográfico sobre `canvas` con halo de acento detrás del bloque de oferta.

**Contenido (D 7 de 12 columnas, alineado abajo a la izquierda)**
1. `overline` `fg-accent`: "FORMACIÓN EN CIBERSEGURIDAD".
2. Nombre de la academia como `display` blanco con punto final en acento: "Academia de Ciberseguridad." (`h1` semántico de la página).
3. Línea de propuesta de valor en `h1` (estilo) blanco, máximo dos líneas: "[PLACEHOLDER] Formación técnica, de punta a punta." Sin punto de acento (ya está en el nombre).
4. Bajada `body-lg` `fg-secondary`, 56ch: "[PLACEHOLDER] Cursos, diplomaturas y especializaciones con clases grabadas y en vivo, evaluaciones y certificados verificables, desde cualquier dispositivo." (§02, objetivos específicos).
5. Acciones: "Ver programas" (primario `lg`, píldora turquesa) e "Inscripciones" (secundario `lg`). Debajo, `body-sm`: "¿Ya tenés cuenta? Ingresá".
6. Fila de hasta 3 tarjetas de oferta compactas (componente 40, variante compacta) con inscripción abierta, la primera con `shadow-glow` al pasar. Portada 4:5 con tipo en `overline` sobre la imagen (chip `glass`), título, fecha de inicio si existe. Enlace a la ficha.

**Responsive:** T texto a 8 de 8 y tarjetas en fila desplazable con ajuste por tarjeta (sin desplazamiento automático); M `display` 44 px, acciones apiladas a ancho completo, una tarjeta visible y la siguiente asomada.

**Estados:** carga con skeleton de tarjetas (`raised`); sin inscripciones abiertas, la fila muestra hasta 3 programas publicados con badge "Inscripción cerrada"; sin programas publicados, no hay fila y "Inscripciones" se reemplaza por "Contacto"; error de datos como "sin programas".

### H-02 Índice de áreas

- Franja `surface` pegada al héroe, con línea superior e inferior `line`.
- Cabecera de 44 px: `overline` "ÁREAS" a la izquierda y "VER TODAS" a la derecha (enlace).
- Fila de áreas visibles separadas por líneas verticales `line`: índice "01" en Geist Mono `caption` `fg-muted` elevado, nombre en Geist 700 a `clamp(1.9rem, 4vw, 3rem)` tracking -0.04em, y cantidad real en `caption` `fg-muted`. Cada área es un enlace a su página (P-10b). Hover y foco: nombre en blanco pleno, subrayado que se dibuja, cantidad en `fg-accent` y flecha en `fg-accent` que aparece.
- Desbordamiento: desplazamiento horizontal manual con ajuste por elemento y máscara de fundido en los bordes. **Sin bucle automático** (Venti lo anima; se excluye por WCAG 2.2.2 y por la regla de movimiento).
- M: lista vertical de filas (nombre `h2-mobile`, índice y cantidad), sin desplazamiento horizontal.
- Estados: solo áreas visibles con oferta publicada; sin ninguna, la franja no se muestra.

### H-03 Buscador y oferta

1. **Buscador** `glass` de 56 px, `radius-lg`, ancho 8 de 12 columnas, con halo de acento detrás: campo "Buscá un curso o programa", select "Todas las áreas", select "Todos los tipos" y botón "Buscar" (primario). Envía a P-10 con los parámetros. En M se apila (campo arriba, selects en una fila, botón a ancho completo).
2. **Encabezado de sección** (patrón repetido en la home): `overline` `fg-accent` "OFERTA ACADÉMICA", `h2` "Inscripciones abiertas" a la izquierda, "Ver todos →" a la derecha, línea `line` debajo y 32 px de separación.
3. Grilla de tarjetas de programa (componente 40, variante programa oscura): 3 columnas en D, 2 en T, 1 en M; máximo 6.

**Estados:** skeleton de 3 tarjetas; sin inscripciones abiertas, `h2` "Programas" con los últimos publicados; sin publicados, la sección completa (buscador incluido) no se muestra; error en línea "No se pudo cargar la oferta. Reintentar".

### H-04 Cuatro entornos integrados

- Banda `subtle`. Encabezado centrado: `overline` "UNA SOLA PLATAFORMA", `h2` "[PLACEHOLDER] Aprender, enseñar y gestionar en un mismo lugar.", bajada `body-lg` `fg-secondary` basada en §03 ("comparten usuarios y datos pero tienen funciones y permisos diferenciados").
- Cuatro tarjetas `surface` con `shadow-card`, `radius-lg`, padding 24, sin imagen: índice mono "01"–"04", `h3`, texto de dos líneas tomado de §03:
  1. Sitio público y catálogo: oferta formativa, programas, docentes e información institucional.
  2. Campus del alumno: clases, materiales, evaluaciones, progreso, certificados y mensajería con docentes.
  3. Administración académica: usuarios, docentes, cursos, contenidos, evaluaciones y reportes.
  4. Entorno práctico de ciberseguridad: badge neutro "ETAPA POSTERIOR" y el texto "Desafíos y laboratorios aislados, con infraestructura propia, en una etapa posterior." Tarjeta sin enlace, sin hover y con texto `fg-muted`, para que no se lea como disponible. **Requiere aprobación del usuario** por ser un aviso de función futura (`CLAUDE.md` §8); sin aprobación, la grilla muestra solo los tres primeros.
- Las tarjetas 1 a 3 no son enlaces (describen la plataforma); la acción de la sección es "Ver programas".
- D 4 columnas (3 sin la cuarta); T 2 × 2; M una columna.

### H-05 Campus del alumno

- D 5 + 7 columnas. Izquierda: maqueta de teléfono (marco `radius-xl`, borde `line-strong`, sombra `shadow-raised`) con la captura real de C-01 en tema claro. Derecha: `overline` "CAMPUS", titular `h2` con frase de acento: "[PLACEHOLDER] Estudiá. Avanzá. **Retomá.**", bajada `body-lg`.
- Lista de filas (componente 49): etiqueta mono a la izquierda (140 px), título `h4` y texto `body-sm` `fg-secondary` a la derecha; filas separadas por `line`.

| Etiqueta | Título | Texto (§04) |
|---|---|---|
| PROGRESO | Retomá donde dejaste | Avance por lección y por curso, y acceso directo a la siguiente clase. |
| MATERIALES | Todo en cada clase | PDF, documentos, presentaciones e imágenes junto al video. |
| EVALUACIONES | Corrección automática | Cuestionarios con intentos, tiempo límite y nota mínima. |
| CONSULTAS | Hablá con tus docentes | Mensajes privados desde cada curso o lección, con aviso por correo. |

- T y M: maqueta arriba (ancho máximo 320 px, centrada), lista debajo.
- Sin captura aprobada: no hay maqueta y la lista ocupa 8 columnas.

### H-06 Clases grabadas y en vivo

- Bloque alternado (texto 6 columnas a la izquierda, marco de vista 6 a la derecha).
- Texto: `overline` "CLASES", `h2` "[PLACEHOLDER] Clases grabadas y en vivo.", bajada, y lista de filas simples (sin etiqueta) con línea entre filas:
  - Videos con calidad adaptable a tu conexión.
  - Protegidos: se ven solo dentro del campus.
  - Clases en vivo por Zoom o Meet, con el enlace en tu curso.
  - La grabación queda publicada como lección.
- Marco de vista (componente 50): barra superior con `overline` "LECCIÓN" y ruta mono `/campus/…/leccion`, captura real de C-04 (reproductor y temario), leyenda de demostración.
- No se menciona calendario, agenda ni transmisión propia (§12). M y T: marco debajo del texto.

### H-07 Certificados verificables

- Bloque alternado inverso (marco a la izquierda, texto a la derecha).
- Marco de vista con la vista real del certificado de demostración (A4 horizontal reducido) y el código en Geist Mono.
- Texto: `overline` "CERTIFICADOS", `h2` "[PLACEHOLDER] Certificados que cualquiera puede verificar.", lista de filas: emisión automática al aprobar el curso · código único en cada certificado · página pública de validación.
- Formulario en línea funcional: campo "Código del certificado" (Geist Mono) y botón "Validar" (secundario) que lleva a P-09 con el código. Sin resultado en la home.

### H-08 Seguridad

- Banda `subtle`. D 5 + 7: izquierda `overline` "SEGURIDAD", `h2` "[PLACEHOLDER] La seguridad, desde el diseño." y bajada que cita el espíritu de §09 ("Para una institución de ciberseguridad, la plataforma también es una carta de presentación"); derecha lista de filas con etiqueta mono (componente 49):

| Etiqueta | Título | Texto (§09) |
|---|---|---|
| ACCESO | Permisos verificados | Cada perfil se valida en el servidor y en la base de datos. |
| DOBLE FACTOR | Cuentas protegidas | Obligatorio para perfiles administrativos y disponible para alumnos. |
| CONTENIDOS | Videos y materiales protegidos | Enlaces firmados y temporales. |
| DATOS | Datos personales cuidados | Cifrado en tránsito y en reposo; tratamiento conforme a la Ley 25.326. |
| TRAZABILIDAD | Registro de acciones | Las acciones administrativas quedan registradas. |

- **Condición de publicación:** cada fila se publica solo si `backend-security` confirma que la medida está implementada y verificada en producción; una afirmación de seguridad falsa es un dato ficticio (`CLAUDE.md` §8). Sin sellos, certificaciones ni logos de terceros.
- T y M: una columna.

### H-09 Cuerpo docente

- Encabezado de sección ("DOCENTES", `h2` "Cuerpo docente", "Ver todos →"). Fila de hasta 4 docentes publicados: foto real 1:1 `radius-lg` en escala de grises que recupera color al pasar (con movimiento reducido, color fijo), nombre `h4`, especialidad `body-sm` `fg-secondary`. Enlace a P-06.
- D 4 columnas, T 2, M 2. Sin docentes publicados: no se muestra.

### H-10 Noticias e investigaciones

- Encabezado de sección ("NOVEDADES", `h2` "Noticias e investigaciones", "Ver todas →"). Lista de 3 filas: fecha en Geist Mono `caption` (columna de 120 px), badge de tipo, título `h3` con enlace y flecha que avanza, resumen de una línea. Sin publicaciones: no se muestra.

### H-11 Llamado final

- `canvas`, padding 128 px (M 80). Titular `display` alineado a la izquierda en dos líneas: "[PLACEHOLDER] Tu formación en ciberseguridad" / "**empieza acá.**" (segunda línea en `fg-accent`). A la derecha (D) o debajo: "Ver inscripciones" (primario `lg`) y "Ver programas" (secundario).
- Sin inscripciones abiertas: botón primario "Ver programas" y secundario "Contacto".

### H-12 Pie

- `canvas` con línea superior `line`. Columnas de `entornos-y-pantallas.md` §2.2 (Programas · Áreas · Institución · Estudiantes · Ayuda y legal), títulos `overline` `fg-muted`, enlaces `body-sm` `fg-secondary` que pasan a `fg`. Nombre con punto de acento y una línea descriptiva `[PLACEHOLDER]`. Fila inferior: "© {año} Academia de Ciberseguridad" (nombre provisional) y enlaces legales si existen.
- M: columnas como acordeón (componente 22).
- Sin datos de contacto ni redes hasta que la institución los provea.

## 4. Lo que se tomó y lo que no de Venti

| Se tomó | No se tomó |
|---|---|
| Base casi negra y bandas apenas más claras | Naranja bermellón (se reemplaza por turquesa) |
| Encabezado translúcido con desenfoque | Carruseles y franjas en bucle automático |
| Héroe a sangre con imagen oscurecida | Brillo que recorre textos y tarjetas; reflejos dorados |
| Geist pesada con interletrado cerrado y punto final de acento | Mascota y sus animaciones; letra redondeada del logo |
| Etiquetas mono en mayúsculas con interletrado amplio | Formas de entrada (muescas, troqueles, botones "ticket") |
| Tarjetas oscuras con borde fino y elevación al pasar | Precios, compra, planes, cuentas regresivas |
| Listas con filas separadas por líneas finas | Datos de ejemplo presentados como reales |
| Maquetas de dispositivo y marcos de vista con datos de ejemplo rotulados | Textos, nombres y estructura comercial de Venti |
| Botones en píldora, buscador de vidrio, halo de color detrás | Rotaciones al pasar el puntero |

## 5. Accesibilidad específica

- Un único `h1` (nombre de la academia y propuesta de valor en el mismo encabezado; la segunda línea es un `span` con estilo `h1`).
- Cada sección con `aria-labelledby` a su `h2`.
- Índice de áreas: lista de enlaces con nombre accesible "{Área}, {n} programas"; el desplazamiento horizontal también funciona con teclado (foco hace visible el elemento).
- Maquetas: `img` con `alt` que describe la pantalla; la leyenda de demostración es texto visible.
- Velo del héroe garantizado en la zona del texto (sección 3.4 del sistema).
- Escala de grises de fotos de docentes: solo decorativa; el nombre siempre es texto.
