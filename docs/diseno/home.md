# Home del sitio público (P-01)

> **PROVISIONAL.** Cada referencia cumple un único rol (corrección del responsable, DV-28):
> - **Estructura y ritmo:** el video de referencia de la plataforma educativa (orden de secciones, jerarquía, densidad y patrones de interacción).
> - **Estilo visual:** el lenguaje de Venti (modo oscuro, transparencias con desenfoque, base casi negra con un único acento, tipografía pesada, etiquetas monoespaciadas, bordes finos, efectos discretos). No se toma su estructura.
> - **Contenido:** Propuesta v1.1 y ampliación de Fase 1 (ADR 0008).
>
> Nombre provisional: "Academia de Ciberseguridad" (DP-01). Tokens en `sistema-de-diseno.md` y `src/app/globals.css` (tema oscuro); componentes citados como "componente N" de `componentes.md`.

## 1. Mapa de la home

| # | Sección | Patrón del video que adapta | Contenido y justificación en la Propuesta |
|---|---|---|---|
| H-00 | Encabezado | Encabezado con marca, enlaces y "Acceder" | Navegación del portal: §03 (sitio público), RF-INS-01 |
| H-01 | Héroe | Titular grande con palabras destacadas, bajada y acción principal; a la derecha, grilla 2×2 de vistas previas con docente y duración | Propuesta de valor (§01, §02) y programas con inscripción abierta: §04 (catálogo, ficha), ADR 0008 (programas, diplomaturas, especializaciones, cursos, seminarios; RF-SOL) |
| H-02 | Experiencia del campus | Selector vertical de beneficios, captura del producto al centro y texto a la derecha | Campus con progreso y "retomar donde dejó", lecciones con video y materiales, evaluaciones, certificados verificables: §03, §04 |
| H-03 | Áreas y oferta | "Escuelas": bloques grandes navegables con nombre y flecha | Áreas temáticas y tipos de oferta: §04 (catálogo con filtros), RF-ARE-02, RF-PRO-03 |
| H-04 | Clases en vivo y acompañamiento docente | Titular centrado de comunidad y dos bloques destacados (en vivo) | Clases grabadas protegidas y con calidad adaptable, clases en vivo por Zoom o Meet, grabación como lección, mensajería con docentes, cuerpo docente: §03, §04 |
| H-05 | Noticias e investigaciones | Flujo de actividad de la comunidad | RF-PUB (ADR 0008) |
| H-06 | Metas | Titular centrado rodeado de metas | Objetivos formativos y seguridad como carta de presentación: §02, §09 |
| H-07 | Llamado final | Titular centrado con acción única | Inscripción por solicitud, sin pagos: RF-SOL, §12 |
| H-08 | Pie extenso | Marca y columnas largas con desplegables | Mapa del portal: §03, RF-INS-01 |

Secciones del video excluidas: banner de precios con cuenta regresiva y planes (§12); testimonios (no hay testimonios reales, `CLAUDE.md` §8); retos (gamificación Fase 2, CTF Fase 3); collage de comunidad y foros (Fase 2); botón flotante de WhatsApp (no previsto); alta embebida con Google (fuera del stack de autenticación aprobado). Tampoco se muestran apps nativas, calendario de clases ni laboratorios como disponibles (§12, §05).

## 2. Traslado del ritmo del video al estilo de Venti

El video alterna fondo oscuro con bloques saturados de varios colores. Con el lenguaje de Venti:

1. **Base única oscura** (`canvas`) y bandas apenas más claras (`subtle`) para separar H-02 y H-04. Sin bloques multicolor.
2. **Bloques del video → superficies oscuras con borde fino** (`surface` + `shadow-card`, `radius-lg`). El "color" de cada bloque se reemplaza por jerarquía: índice monoespaciado, titular pesado y, solo en el elemento activo, el acento.
3. **Un único acento con intención:** turquesa para la acción principal, el elemento activo del selector, el punto final del nombre y una frase destacada del titular. No más de una frase o punto destacado por pantalla.
4. **Transparencias:** encabezado `glass-header`; chips y buscador sobre imágenes en `glass`. Siempre con reemplazo opaco.
5. **Capturas reales** del campus en marcos de vista (tema claro anidado, como la pantalla real) con la leyenda "Vista de la plataforma con datos de demostración."
6. **Efectos discretos:** elevación de 4 px y subrayados que se dibujan al pasar; un halo de acento por pantalla. Sin bucles, carruseles automáticos, inclinaciones ni aparición ligada al desplazamiento.

## 3. Secciones

Contenedor `max-w-site`. Breakpoints: **M** < 768 · **T** 768–1023 · **D** ≥ 1024. Textos `[PLACEHOLDER]` a validar (DV-10).

### H-00 Encabezado

- Fijo, 64 px (M 56), `glass-header`, separador `line-subtle`. Solo texto `fg` y `fg-accent`.
- Izquierda: "Academia de Ciberseguridad" (Geist 700) con punto final en `fg-accent`.
- Centro: navegación de `entornos-y-pantallas.md` §2.2 (Programas ▾ · Institución ▾ · Noticias e investigaciones · Contacto) con subrayado que se dibuja y sección actual subrayada en acento.
- Derecha: "Ingresar" (botón claro) e "Inscripciones" (secundario). Con sesión: "Ir al campus" / "Ir a administración".
- Excluye: "Empresas", enlace promocional, "Precios".

### H-01 Héroe

**Patrón del video:** titular grande a la izquierda con palabras en color, bajada y acción; a la derecha, grilla 2×2 de vistas previas con persona, título y duración.

**Fondo:** `canvas` con halo de acento detrás de la grilla. Si hay imagen institucional real, se usa a sangre con el velo de héroe (`sistema-de-diseno.md` §8) y la grilla queda sobre `glass`.

**Columna de texto (D 6 de 12)**
1. `overline` `fg-accent`: "FORMACIÓN EN CIBERSEGURIDAD".
2. `h1` con estilo `display`: "[PLACEHOLDER] Formación en ciberseguridad, **de punta a punta.**" (frase final en `fg-accent`, como las palabras destacadas del video).
3. Bajada `body-lg` `fg-secondary`, 2 líneas: "[PLACEHOLDER] Diplomaturas, especializaciones, cursos y seminarios con clases grabadas y en vivo, evaluaciones y certificados verificables." (§02, ADR 0008).
4. Acciones: "Ver programas" (primario `lg`) e "Inscripciones" (secundario `lg`). Debajo, `body-sm`: "¿Ya tenés cuenta? Ingresá · Creá tu cuenta" (registro público, RF-REG). Reemplaza al alta embebida del video.

**Columna de vistas previas (D 6 de 12)**
- `h2` estilo `h3`: "Inscripciones abiertas".
- Grilla 2×2 de hasta 4 programas o cursos publicados con inscripción abierta (componente 40, variante compacta): portada 4:3 con chip `glass` del tipo ("DIPLOMATURA"), chip de duración en Geist Mono si existe, título `h4`, docente o coordinación en `body-sm` `fg-secondary`. **Sin ícono de reproducción** (el video del curso es privado, §04). Toda la tarjeta enlaza a la ficha; elevación al pasar y `shadow-glow` en la primera.
- "Ver todos los programas →".

**Responsive:** T texto a ancho completo y grilla 2×2 debajo; M `display` 44 px, acciones apiladas, grilla en 2 columnas con portada 1:1 (o 1 columna con 1–2 elementos).

**Estados:** skeleton de 4 tarjetas en `raised`; sin inscripciones abiertas, `h2` "Programas" con publicados y badge "Inscripción cerrada"; sin publicados, no hay columna derecha, el texto ocupa 8 columnas y "Inscripciones" pasa a "Contacto"; 1–3 elementos sin celdas vacías (1 ancha; 2 en fila; 1 ancha + 2); error de datos como "sin programas".

### H-02 Experiencia del campus

**Patrón del video:** selector vertical de bloques con etiqueta (el activo se expande con su titular), captura del producto en marco al centro y texto a la derecha.

**Fondo:** banda `subtle`. Encabezado: `overline` "CAMPUS", `h2` "[PLACEHOLDER] Un campus para estudiar sin distracciones."

| Etiqueta | Titular del ítem activo | Texto (§04) | Captura |
|---|---|---|---|
| PROGRESO | Retomá donde dejaste | Avance por lección y por curso, y la siguiente clase a un clic. | Inicio del campus (C-01) |
| CLASES | Video y materiales en un lugar | Videos con calidad adaptable, protegidos dentro del campus, con PDF, documentos y presentaciones. | Lección (C-04) |
| EVALUACIONES | Comprobá lo que aprendiste | Cuestionarios con corrección automática, intentos, tiempo límite y nota mínima. | Cuestionario (C-05) |
| CERTIFICADOS | Certificados verificables | Emisión al aprobar, código único y página pública de validación. | Certificados (C-06) |

**Layout D (3 + 6 + 3):** selector vertical (componente 51) · marco de vista (componente 50) con la captura del ítem activo · texto `body-lg` `fg-secondary` sin tarjeta. El ítem CERTIFICADOS suma debajo del texto un enlace "Validar un certificado →" (P-09).

**Responsive:** T selector horizontal arriba, captura y texto debajo; M sin pestañas, los cuatro ítems en secuencia con su captura.

**Capturas:** reales, con datos de demostración rotulados. Sin capturas aprobadas, la columna central no se renderiza (D 4 + 8). Un ítem cuya función no esté implementada no se muestra.

### H-03 Áreas y oferta

**Patrón del video:** "escuelas" como bloques grandes navegables con nombre y flecha, en fila con desplazamiento.

**Fondo:** `canvas`. Encabezado: `overline` "OFERTA ACADÉMICA", `h2` "[PLACEHOLDER] Elegí qué estudiar", "Ver todos los programas →" a la derecha, línea `line` debajo.

1. **Tipos de oferta** (RF-PRO-03): fila de dos enlaces destacados como filas grandes (componente 49 en variante enlazada): "Diplomaturas y especializaciones" y "Cursos y seminarios", cada uno con la cantidad real publicada y flecha. Se ocultan si no tienen oferta.
2. **Áreas temáticas** (RF-ARE-02): bloques de área (componente 47) con las áreas visibles cargadas por la administración, en el orden definido por ella. D 3 columnas (filas según cantidad, sin carrusel con hasta 6; con más de 6, fila desplazable manual con ajuste por bloque y botones Anterior/Siguiente); T 2 columnas; M 2 columnas compactas.
- Los nombres de las áreas salen de la base; no se precargan áreas en el diseño.

**Estados:** skeleton de 6 bloques; áreas sin oferta publicada no se muestran; sin áreas ni tipos con oferta, la sección no se muestra; error: sección omitida y error registrado.

### H-04 Clases en vivo y acompañamiento docente

**Patrón del video:** titular centrado de comunidad seguido de dos bloques destacados ("retos" y "eventos en vivo"); se conserva el de eventos en vivo y el segundo pasa a ser el acompañamiento docente.

**Fondo:** banda `subtle`. `h2` centrado: "[PLACEHOLDER] Aprendés con docentes, en vivo y a tu ritmo." y bajada `body-lg` centrada, 56ch.

**Dos bloques** (`surface`, `shadow-card`, `radius-lg`, padding 32, D 6 + 6):
- **Clases en vivo** (§04, §12): `overline` "EN VIVO", `h3` "Clases sincrónicas por Zoom o Meet", lista de filas simple (componente 49): el enlace se publica en tu curso · la grabación queda como lección · videos con calidad adaptable y protegidos. Imagen institucional real opcional arriba (16:9, `radius-md`); sin imagen, solo texto. Sin fechas, agenda ni cupos (no hay calendario, §12).
- **Acompañamiento docente** (§03, §04): `overline` "DOCENTES", `h3` "Consultas privadas con tus docentes", texto sobre la mensajería desde cada curso o lección con aviso por correo, y fila de hasta 4 avatares reales del cuerpo docente con nombre y especialidad, más "Conocer el cuerpo docente →" (P-12). Sin docentes publicados, el bloque muestra solo el texto.

**Responsive:** T y M bloques apilados.

**Excluye:** retos, collage de fotos, inclinación de tarjetas, contadores de asistentes.

### H-05 Noticias e investigaciones

**Patrón del video:** flujo de actividad de la comunidad, adaptado al contenido institucional.

**Fondo:** `canvas`. Encabezado: `overline` "NOVEDADES", `h2` "Noticias e investigaciones", "Ver todas →", línea `line`.

**Ítems:** las 3 últimas publicaciones como tarjetas oscuras (componente 40, variante publicación): imagen 16:9 si existe (sin imagen, sin portada simulada), badge de tipo, fecha en Geist Mono, título `h3` como enlace y resumen de 2 líneas. D 3 columnas; T lista con miniatura; M lista.

**Estados:** skeleton de 3; sin publicaciones o error, la sección no se muestra.

### H-06 Metas

**Patrón del video:** titular centrado rodeado de globos con metas del estudiante.

**Fondo:** `canvas`, padding 128 px (M 80), halo de acento detrás del titular. `h2` centrado estilo `h1`: "[PLACEHOLDER] Formate para proteger lo digital."

**Etiquetas:** lista `ul` de 5 a 7 metas estáticas, no interactivas: chip `glass` con texto `fg` `body`, `radius-full`, padding 8 × 16. D en dos filas desplazadas alrededor del titular; T y M en una fila con salto centrada debajo. Sin animación. Contenido `[PLACEHOLDER]` alineado con los objetivos de §02 y la oferta real (por ejemplo: investigar delitos informáticos, proteger datos personales, gestionar incidentes de seguridad), a validar por la institución.

**Estados:** sin metas aprobadas, la sección no se muestra.

### H-07 Llamado final

**Patrón del video:** titular centrado con una acción.

**Fondo:** `canvas`, padding 128 px (M 80), línea `line` superior. Centrado, 720 px:
1. `overline` `fg-accent`: "INSCRIPCIONES".
2. `h2` estilo `display`: "[PLACEHOLDER] Empezá tu formación **hoy.**" (última palabra en acento).
3. `body-lg` `fg-secondary`: "Creá tu cuenta, elegí un programa con inscripción abierta y enviá tu solicitud." (proceso real de RF-SOL; sin precios).
4. "Ver inscripciones" (primario `lg`) y "Ver programas" (secundario `lg`).

**Estados:** sin inscripciones abiertas, el primario es "Ver programas", el secundario "Contacto" y el texto invita a conocer la oferta.

### H-08 Pie extenso

**Patrón del video:** marca a la izquierda y columnas largas, con desplegables por escuela.

**Fondo:** `canvas`, línea `line` superior. Títulos de columna en `overline` `fg-muted`; enlaces `body-sm` `fg-secondary` que pasan a `fg` con subrayado.

| Columna | Enlaces (solo con contenido publicado) |
|---|---|
| Marca | "Academia de Ciberseguridad." y una línea descriptiva `[PLACEHOLDER]` |
| Programas | Programas académicos · Diplomaturas y especializaciones · Cursos y seminarios |
| Áreas | Áreas visibles |
| Institución | La academia · Autoridades académicas · Cuerpo docente · Convenios y certificaciones · Noticias e investigaciones |
| Estudiantes | Inscripciones · Crear cuenta · Ingresar al campus · Validar un certificado |
| Ayuda y legal | Preguntas frecuentes · Contacto · Política de privacidad · Términos (si están aprobados) |

Fila inferior: "© {año} Academia de Ciberseguridad". Sin datos de contacto ni redes hasta que la institución los provea.

**Layout:** D marca en 3 columnas y enlaces en 9; T marca arriba y 3 columnas; M columnas como acordeón (componente 22), equivalente a los desplegables del video.

## 4. Lugar de los cuatro entornos (§03)

No son una sección propia de la home. Aparecen donde corresponde: el sitio público es la home misma; el campus, en H-02; la administración no se promociona al público; el entorno práctico (Fase 3) no aparece en la home (sin "próximamente", `CLAUDE.md` §8).

## 5. Accesibilidad específica

- Un único `h1` (H-01). Cada sección con `aria-labelledby` a su `h2`.
- Selector de H-02: patrón ARIA "tabs" vertical con activación manual; en M, contenido lineal.
- Bloques de área: un enlace por bloque, nombre accesible "{Área}, {n} programas".
- Metas: lista no interactiva.
- Contraste del texto sobre `glass` y sobre imágenes calculado con el peor fondo (`sistema-de-diseno.md` §3.4 y §8).
- Nada depende de hover ni de desplazamiento; todo respeta `prefers-reduced-motion` y `prefers-reduced-transparency`.
