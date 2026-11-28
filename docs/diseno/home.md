# Home del sitio público (P-01)

> **PROVISIONAL** en lo visual (identidad Cliclex relevada, DV-13 a DV-15). Reemplaza la jerarquía de P-01 en `entornos-y-pantallas.md` §2. Tokens en `sistema-de-diseno.md`; componentes citados como "componente N" de `componentes.md`.

## 1. Origen y criterio

El responsable pidió que la home "quede igual" a una grabación de la home de Platzi, "adaptada a nuestro proyecto". Interpretación aplicada:

- **Se reproduce:** estructura, orden de secciones, ritmo de bandas y bloques, jerarquía tipográfica (titular grande a la izquierda, contenido de producto a la derecha), densidad y patrones de interacción.
- **No se copia:** logotipo, paleta, ilustraciones, mascota, fotografías, textos ni nombres de secciones. Se usa la identidad provisional de Cliclex.
- **Se excluye:** lo que está fuera de alcance (Propuesta §12), lo que es Fase 2 o 3 (Propuesta §04 y §05) y lo que exigiría datos que no existen (`CLAUDE.md` §8).

### 1.1 Mapa de la referencia

| # | Sección de la referencia | Tratamiento | Sección propia |
|---|---|---|---|
| 0 | Banner fijo de oferta con precio y cuenta regresiva | **Excluida** (pagos y comercialización, §12) | — |
| 1 | Encabezado con logotipo, enlaces, "Empresas" y "Acceder" | Adaptada | H-00 |
| 2 | Héroe: titular con palabras destacadas, bajada, alta de cuenta con Google o correo; a la derecha, grilla 2×2 de clases con docente y duración | Adaptada (sin formulario de alta embebido ni acceso con Google) | H-01 |
| 3 | Testimonios de estudiantes en carrusel con video | **Excluida** (no hay testimonios reales; ver 1.2) | — |
| 4 | Beneficios: selector vertical de bloques de color, captura del producto al centro, texto a la derecha | Adaptada | H-02 |
| 5 | Escuelas: carrusel de bloques ilustrados con nombre y flecha | Adaptada como áreas (seis ejes de acción) | H-03 |
| 6 | Comunidad: titular centrado con collage de fotos que aparece al desplazar; tarjetas inclinadas de retos y eventos en vivo | Adaptada como acompañamiento docente y clases en vivo, sin collage, sin retos, sin inclinación | H-04 |
| 6b | (Flujo de actividad de la comunidad) | Adaptada como últimas noticias e investigaciones | H-05 |
| 7 | Metas: titular centrado rodeado de globos de texto animados | Adaptada con etiquetas estáticas | H-06 |
| 8 | Llamado final con titular y botón | Adaptada | H-07 |
| 9 | Planes y precios con selector Personas / Empresas | **Excluida** (§12) | — |
| 10 | Pie con logotipo, escuelas desplegables, comunidad, recursos, soporte y legal | Adaptado | H-08 |
| — | Botón flotante de WhatsApp | **Excluido** (no previsto en el alcance) | — |

### 1.2 Exclusiones y motivo

| Elemento | Motivo | Se reconsidera si |
|---|---|---|
| Banner de precios y cuenta regresiva | Pagos fuera de alcance (§12); urgencia artificial | Nunca en Fase 1 |
| Planes y precios | §12 | Nunca en Fase 1 |
| Botón flotante de WhatsApp | No previsto; requiere número y atención institucional | La institución lo pide y se aprueba como cambio de alcance |
| Testimonios / historias de éxito | `CLAUDE.md` §8; no hay testimonios reales con consentimiento | La institución entrega testimonios reales con autorización escrita y se aprueba la sección |
| Formulario de alta embebido en el héroe y acceso con Google | Crear cuenta no habilita cursos (la inscripción la gestiona la institución); el acceso social no está en el stack de autenticación aprobado | Se aprueba acceso social como dependencia |
| Retos | Gamificación (Fase 2) y CTF (Fase 3) | Fase 2/3 |
| Collage de fotos de comunidad, foros | Comunidad y foros son Fase 2; no hay fotos reales | Fase 2 con material real |
| Fechas y agenda de eventos en vivo | Sin calendario (§12) | Fase 2 |
| "Empresas", "Black Friday", podcast, lanzamientos, "trabajá con nosotros", manual de marca | Sin contenido ni alcance | Pedido institucional aprobado |
| Ilustraciones, mascota, íconos decorativos, palabras con degradado | Identidad ajena y estética recargada (DV-08) | Nunca |
| Aparición de contenido ligada al desplazamiento, tarjetas inclinadas, globos animados | Movimiento decorativo (`sistema-de-diseno.md` §10) | Nunca |

## 2. Ritmo visual: bloques de color sin recarga (DV-15)

La referencia alterna fondo negro con bloques saturados de varios colores. El responsable pidió antes "no estética recargada, sin exceso de tarjetas ni degradados". Traslado propuesto:

1. **Tres superficies de bloque y nada más:** petróleo (`bg-inverse`), verde primario (`bg-brand-surface`) y gris claro (`bg-sunken`). Color plano, sin degradados.
2. **El cian no es superficie de bloque.** Solo aparece como texto destacado, `overline`, indicador de 2 px, foco o botón primario, y siempre sobre petróleo o verde.
3. **Un bloque verde por pantalla, dos en toda la página:** el ítem activo del selector de H-02 y la banda final H-07.
4. **Bandas alternadas:** H-01 petróleo · H-02 y H-03 claro · H-04 petróleo · H-05 y H-06 claro · H-07 verde · H-08 petróleo. Nunca dos bandas oscuras seguidas salvo H-07/H-08, separadas por el cambio de tono.
5. **El gráfico es la retícula:** dentro de los bloques, la retícula de líneas finas y un número índice en Roboto Mono reemplazan a las ilustraciones.
6. **Sin elevación ni inclinación:** bloques con `radius-lg`, sin sombra, alineados a la retícula de 12 columnas.
7. **Tarjetas solo donde ya existían:** las vistas previas de programas del héroe (componente 40 en variante compacta). Los demás bloques son superficies de sección o enlaces de bloque, no tarjetas con borde.

## 3. Secciones

Contenedor de 1200 px. Breakpoints: **M** < 768 · **T** 768–1023 · **D** ≥ 1024. Los textos marcados `[PLACEHOLDER]` son propuestas a validar por la institución (DV-10) y no se publican sin aprobación.

### H-00 Encabezado

Navegación principal del portal definida en `entornos-y-pantallas.md` §2.2. En la home, el encabezado arranca sobre petróleo (continuo con H-01: nombre "Cliclex" en blanco, enlaces en blanco, foco cian) y al desplazar más allá de H-01 pasa a `canvas` con separador `line`. Transición de color en `duration-base`; con movimiento reducido, cambio inmediato.

Adapta: encabezado con marca a la izquierda y acceso a la derecha. Excluye: "Empresas", enlace promocional, "Precios".

### H-01 Héroe

**Patrón de la referencia:** titular grande con palabras destacadas en color, bajada, acción principal; a la derecha, grilla 2×2 de vistas previas con docente y duración.

**Fondo:** `bg-inverse` con retícula `line-inverse`. Padding vertical 96 px (D), 80 (T), 64 (M).

**Columna de texto (D 6 de 12 columnas)**
1. `overline` en `fg-accent`: "[PLACEHOLDER] FORMACIÓN EN CIBERSEGURIDAD".
2. `h1` con estilo `display`, blanco, con una frase destacada en `fg-accent` (11,21:1). Propuesta: "[PLACEHOLDER] Formación para prevenir y combatir el **ciberdelito**". Máximo una frase destacada; sin degradado.
3. Bajada `body-lg` en `fg-inverse-secondary`, máximo 2 líneas: descripción institucional de Cliclex validada.
4. Acciones: "Ver programas" (primario inverso `lg`, cian con texto petróleo) y "Solicitar inscripción" (secundario inverso `lg`: transparente, texto blanco, borde `line-inverse-strong`).
5. Línea `body-sm` en `fg-inverse-secondary`: "¿Ya tenés cuenta? **Ingresá**" (enlace cian). Si el registro público está habilitado, se agrega "o **creá tu cuenta**". Reemplaza al formulario de alta embebido de la referencia.

**Columna de vistas previas (D 6 de 12, separación de 1 columna)**
- `h2` estilo `h3`, blanco: "Programas con inscripción abierta".
- Grilla 2×2 de hasta 4 programas publicados con inscripción abierta, ordenados por fecha de inicio más próxima (o por publicación si no hay fecha). Cada vista previa (componente 40, variante compacta sobre petróleo, sin borde):
  - Portada 4:3 con `radius-lg`; si falta, portada tipográfica sobre `petrol-700`.
  - Chip de duración abajo a la izquierda sobre la portada: Roboto Mono `caption`, fondo `petrol-900`, texto blanco, `radius-sm`. Solo si la duración está cargada. **Sin ícono de reproducción**: no hay clase de muestra pública (la referencia muestra clases reproducibles; el video de Cliclex es privado, Propuesta §04).
  - `overline` cian con tipo ("DIPLOMATURA").
  - Título `h4` blanco (enlace a la ficha; toda la vista previa clickeable).
  - Docente o coordinador `body-sm` `fg-inverse-secondary`, solo si está asignado y publicado.
- Enlace "Ver todos los programas →" (cian) debajo de la grilla.

**Responsive**
- T: columna de texto a ancho completo (8 de 8), vistas previas debajo en 2×2.
- M: `display` 40 px, acciones apiladas a ancho completo, vistas previas en lista de 2 columnas con portada 1:1 o, si hay 1–2 programas, una columna.

**Estados**
- Carga: el texto se renderiza en el servidor; la grilla tiene skeleton de 4 vistas previas (`petrol-700`).
- Sin programas con inscripción abierta: el título pasa a "Programas" y se muestran hasta 4 publicados con su badge de estado de inscripción; si no hay ninguno publicado, la columna derecha no se renderiza y la columna de texto ocupa 8 de 12 columnas centradas. "Solicitar inscripción" se reemplaza por "Contacto" cuando no hay inscripciones abiertas.
- 1–3 programas: la grilla se ajusta (1 = una vista previa ancha 16:9; 2 = 2 × 1; 3 = una ancha arriba y dos abajo). Nunca celdas vacías.
- Error de datos: se comporta como "sin programas" y se registra el error.

### H-02 La experiencia del campus

**Patrón de la referencia:** selector vertical de bloques de color (cada uno con una etiqueta tipo "Adaptable"); el activo se expande con su titular; al centro, captura del producto en un marco; a la derecha, texto explicativo.

**Fondo:** `bg-canvas`. `h2` alineado a la izquierda: "[PLACEHOLDER] Un campus pensado para estudiar sin distracciones".

**Ítems** (solo funciones reales de Fase 1; textos propuestos a validar):

| Etiqueta (`overline`) | Titular del ítem activo | Texto | Captura |
|---|---|---|---|
| SEGUIMIENTO | Retomá donde quedaste | El panel muestra tu progreso y la próxima lección de cada curso. | Inicio del campus (C-01) |
| FOCO | Clases claras y protegidas | Video, materiales descargables y temario a mano en cada lección. | Lección (C-04) |
| EVALUACIÓN | Comprobá lo que aprendiste | Cuestionarios con corrección automática, intentos y nota mínima. | Cuestionario (C-05) |
| CERTIFICACIÓN | Certificados verificables | Al aprobar, recibís un certificado con código único que cualquiera puede validar. | Certificados (C-06) |

**Layout D (3 + 6 + 3 columnas)**
- Izquierda: `tablist` vertical (`aria-orientation="vertical"`, componente 21 en variante vertical). Ítem inactivo: bloque `bg-sunken`, `radius-lg`, alto 64 px, `overline` en `fg-secondary`. Ítem activo: bloque `bg-brand-surface`, alto según contenido, `overline` cian, titular `h3` blanco. Flechas arriba/abajo mueven el foco; Enter o Espacio activan.
- Centro: `tabpanel` con la captura en marco: borde `line`, `radius-lg`, padding 8 px `bg-inverse`, imagen 16:10. Cambio de captura con fundido `duration-base`.
- Derecha: texto `body-lg` `fg-secondary` del ítem activo, sin tarjeta, alineado arriba.
- Activación por clic o teclado. **Sin cambio automático ni ligado al desplazamiento.**

**Responsive**
- T: selector horizontal en 4 bloques (los mismos estilos), captura y texto debajo a ancho completo.
- M: sin `tablist`. Los cuatro ítems se apilan, cada uno con `overline`, `h3`, texto y su captura debajo. Todo el contenido visible.

**Capturas**
- Solo capturas reales de la plataforma implementada, tomadas sobre un curso de demostración creado para ese fin, con nombres visiblemente genéricos ("Alumno de demostración") y leyenda `caption` debajo: "Captura de la plataforma con datos de demostración". `alt` descriptivo de lo que muestra la pantalla.
- Hasta tener capturas aprobadas: el centro no se renderiza y el layout D pasa a 4 + 8 columnas (selector + texto). No se usan maquetas ni capturas de otros productos.

**Estados:** contenido estático; sin carga ni vacío. Si una función no está implementada al publicar, su ítem no se muestra.

### H-03 Áreas

**Patrón de la referencia:** "escuelas" como bloques grandes ilustrados de color, con nombre debajo y flecha, en carrusel.

**Contenido:** los seis ejes de acción de Cliclex como áreas del catálogo (decisión del director):
1. Ciberacoso.
2. Delitos informáticos y cibercrimen.
3. Cripto-activos y evidencia digital.
4. Inteligencia artificial y sociedad digital.
5. Protección de datos personales.
6. Proyectos TIC.

**Fondo:** `bg-canvas`. `h2` "[PLACEHOLDER] Elegí un área" a la izquierda; a la derecha enlace "Ver todos los programas →".

**Bloque de área** (enlace a `Programas` filtrado por área; un solo `<a>` por bloque):
- Bloque 4:3, `radius-lg`, tono alternado en damero: petróleo / `bg-sunken` (D: P S P en la primera fila, S P S en la segunda).
- Arriba a la izquierda: índice "01"–"06" en Roboto Mono `h3` (cian sobre petróleo; `fg-secondary` sobre gris).
- Fondo con retícula (`line-inverse` sobre petróleo, `line` sobre gris).
- Abajo: nombre del área en `h3` (blanco sobre petróleo, `fg` sobre gris).
- Debajo del bloque: `body-sm` `fg-secondary` con la cantidad real ("3 programas") y flecha.
- Hover: subrayado del nombre y la retícula pasa de opacidad 0,5 a 1. Sin cambio de color de fondo. Foco: anillo `focus-ring` verde por fuera del bloque, porque la separación de 2 px queda sobre `canvas`.

**Layout:** D 3 × 2 (sin carrusel: seis bloques entran sin ocultar contenido). T 2 × 3. M 2 columnas con bloques 1:1 y nombre en `h4`.

**Estados**
- Carga: skeleton de 6 bloques.
- Área sin programas publicados: el bloque no se muestra (no se promete contenido inexistente). La grilla se recompone; con 1–2 áreas, bloques 16:9 en una fila.
- Ninguna área con programas: la sección no se muestra.
- Error: sección omitida y error registrado.
- Descripciones de cada área: no se muestran hasta que la institución las provea; el bloque funciona solo con el nombre.

### H-04 Clases en vivo y acompañamiento docente

**Patrón de la referencia:** titular centrado de comunidad con collage de fotos, seguido de tarjetas inclinadas de "retos" y "eventos en vivo".

**Fondo:** `bg-inverse`. Titular `h2` centrado, blanco: "[PLACEHOLDER] Aprendés con docentes, no en soledad". Bajada `body-lg` `fg-inverse-secondary` centrada, 56ch.

**Contenido:** tres columnas separadas por líneas verticales `line-inverse` (sin tarjetas), cada una con `overline` cian, `h3` blanco y texto `fg-inverse-secondary`. Solo funciones de Fase 1:

| `overline` | Titular | Texto (propuesto) |
|---|---|---|
| EN VIVO | Clases sincrónicas | Las clases en vivo se dictan por Zoom o Meet con el enlace publicado en tu curso. |
| GRABACIONES | Volvé a verlas cuando quieras | La grabación se publica después como lección del curso. |
| CONSULTAS | Escribile a tu docente | Consultas privadas desde cada curso o lección, con aviso por correo. |

**Imagen opcional:** una fotografía institucional real (clase, docente o actividad de Cliclex) con consentimiento de las personas, 21:9, `radius-lg`, sobre las columnas. Si no hay, no se reserva espacio.

**Responsive:** T y M, columnas apiladas con separadores horizontales `line-inverse`; titular alineado a la izquierda en M.

**Estados:** estático. Excluye fechas, agenda, cupos y contadores de asistentes (§12).

### H-05 Noticias e investigaciones

**Patrón de la referencia:** el flujo de actividad de la comunidad (eventos, charlas). Se adapta con contenido institucional real del nuevo módulo de noticias (P-15).

**Fondo:** `bg-canvas`. `h2` "Noticias e investigaciones" y enlace "Ver todas →".

**Ítems:** las 3 últimas publicaciones. Cada una: imagen 16:9 si existe (si no, sin imagen; no portada tipográfica para no simular contenido), `overline` con tipo y fecha (`NOTICIA · 17 MAY 2024`, `<time>`), título `h3` como enlace, resumen `body` de 2 líneas. Columnas sin bordes, separadas por el medianil.

**Responsive:** D 3 columnas; T lista con miniatura 4:3 a la izquierda (3 de 8 columnas); M lista sin miniatura salvo en el primer ítem.

**Estados:** carga con skeleton de 3 ítems; sin publicaciones o error: la sección no se muestra.

### H-06 Metas

**Patrón de la referencia:** titular centrado sobre metas del estudiante, rodeado de globos de texto que aparecen animados.

**Fondo:** `bg-canvas`, padding vertical 96 px. Titular `h2` centrado, 20ch: "[PLACEHOLDER] Tu formación, al servicio de la protección digital".

**Etiquetas:** lista `ul` de 5 a 7 metas, cada una como etiqueta estática (`body`, borde `line`, `radius-sm`, padding 8 × 12, fondo `canvas`). No son interactivas ni parecen botones (sin hover, sin cursor de enlace). Contenido a proveer por la institución, alineado con los ejes (por ejemplo: prevenir el ciberacoso, investigar delitos informáticos, proteger datos personales), marcado `[PLACEHOLDER]` hasta su aprobación.

**Layout:** D dos filas desplazadas alrededor del titular (3 arriba, 3–4 abajo), con posiciones fijas en la retícula; T y M una fila con salto de línea centrada debajo del titular. Sin animación.

**Estados:** estático. Sin metas aprobadas: la sección no se muestra y H-07 queda a continuación de H-05.

### H-07 Llamado final

**Patrón de la referencia:** titular centrado con acción única.

**Fondo:** `bg-brand-surface` a ancho completo, padding vertical 96 px (M 64). Contenido centrado, 640 px:
1. `overline` cian: "INSCRIPCIONES".
2. `h2` blanco: "[PLACEHOLDER] Empezá tu formación en Cliclex".
3. Texto `body-lg` en `fg-on-brand-secondary` (6,35:1) que explica el proceso real: "Enviá tu solicitud y el equipo académico te contacta." (solo si ese es el proceso confirmado).
4. Acciones: "Solicitar inscripción" (primario inverso `lg`, cian con texto petróleo, 5,69:1 de borde contra verde) y "Ver programas" (secundario inverso con borde blanco, porque `line-inverse-strong` no llega a 3:1 sobre verde).

**Estados:** sin inscripciones abiertas, la acción primaria es "Ver programas" y la secundaria "Contacto"; el `overline` y el texto cambian a una invitación a conocer la oferta.

### H-08 Pie de página

**Patrón de la referencia:** marca a la izquierda y columnas extensas (escuelas con desplegables, comunidad, recursos, soporte, legal).

**Fondo:** `bg-inverse`, enlaces blancos con hover subrayado y foco cian, títulos de columna `overline` en `fg-inverse-secondary`.

| Columna | Enlaces (solo si la página existe y tiene contenido) |
|---|---|
| Marca | "Cliclex" en texto (DV-01), descripción institucional de una línea, correo y teléfonos de contacto y redes, **solo después de su validación** |
| Programas | Diplomaturas · Especializaciones · Cursos · Seminarios · Todos los programas |
| Áreas | Los seis ejes (solo los que tienen programas publicados) |
| Institución | Sobre Cliclex · Autoridades académicas · Cuerpo docente · Convenios y certificaciones · Noticias e investigaciones |
| Estudiantes | Inscripciones · Crear cuenta (si el registro está habilitado) · Ingresar al campus · Validar un certificado |
| Ayuda y legal | Preguntas frecuentes · Contacto · Política de privacidad · Términos y condiciones (si están aprobadas) |

Fila inferior separada por `line-inverse`: "© {año} Laboratorio Cliclex ONG" en `caption`.

**Layout:** D marca en 3 columnas y cinco columnas de enlaces en las 9 restantes (Programas y Áreas pueden compartir columna). T marca a ancho completo y enlaces en 3 columnas. M marca y cada columna como acordeón (`details`/`summary`, componente 22), equivalente a los desplegables de la referencia.

## 4. Accesibilidad específica

- Un único `h1` (el titular de H-01). Cada sección es un `section` con `aria-labelledby` a su `h2`.
- La palabra destacada del titular es un `span` sin semántica adicional; el texto se lee completo.
- Selector de H-02: patrón ARIA "tabs" vertical; en M se reemplaza por contenido lineal.
- Bloques de área: un enlace por bloque con nombre accesible "{Área}, {n} programas".
- Etiquetas de H-06: lista sin rol interactivo.
- Encabezado que cambia de petróleo a claro: el contraste de cada estado se verificó (blanco 14,06:1 y `fg` 11,73:1).
- Ningún contenido depende de hover ni de desplazamiento.

## 5. Datos que la home necesita del modelo

Para consulta de `architect` y `product-analyst`: tipo de programa, área (uno de los seis ejes), estado de inscripción (abierta/cerrada), fecha de inicio, duración, docente o coordinador visible, portada con `alt`; publicaciones con tipo (noticia/investigación), fecha, resumen e imagen.
