# Sistema de diseño: propuesta visual provisional

> **PROVISIONAL.** La academia todavía no entregó logotipo, colores, tipografías ni lineamientos de marca (Propuesta §11 y §13, "Identidad institucional"). Todo lo que sigue es una base de trabajo reversible para que `frontend` pueda implementar con consistencia. Cuando lleguen los lineamientos oficiales se reemplazan los valores de los tokens; los nombres semánticos, las reglas de uso y los criterios de accesibilidad se mantienen. El detalle de cada decisión y su reemplazo está en `decisiones-visuales-provisionales.md`.

Alcance: los cuatro entornos de la Propuesta §03 comparten este sistema. Fase 1 cubre sitio público y catálogo, campus del alumno y administración académica. El entorno práctico es Fase 3 (Propuesta §04, "Laboratorios") y solo se prevé.

Documentos relacionados:
- `componentes.md`: inventario de componentes, variantes, estados y accesibilidad.
- `entornos-y-pantallas.md`: layouts, navegación y pantallas de Fase 1 con sus estados.
- `decisiones-visuales-provisionales.md`: registro de decisiones provisionales.

---

## 1. Principios de diseño

1. **La tipografía construye la jerarquía.** Tamaño, peso y espacio ordenan la información antes que el color, los recuadros o las sombras. Diseño editorial: titulares claros, columnas de lectura acotadas, líneas finas como separadores.
2. **Sobriedad técnica.** La tecnología se expresa con precisión: retícula estricta, tipografía monoespaciada para metadatos y códigos, un único color de marca. Nada de estética "hacker" (código en cascada, calaveras, verde fosforescente, candados decorativos).
3. **Pocas superficies.** Una tarjeta solo cuando agrupa una unidad accionable e independiente (un curso del catálogo, un curso del alumno). El resto se resuelve con espacio, separadores y listas.
4. **Cada entorno, su prioridad.** Sitio público: presentar con autoridad. Campus: aprender sin distracciones ("qué estudio, dónde quedé, qué sigue"). Administración: operar rápido y sin ambigüedad.
5. **Verdad en la interfaz.** No se muestra un dato que no exista. Lo faltante se ve como faltante (sección 12), nunca se rellena con ejemplos que parezcan reales (`CLAUDE.md` §8).
6. **Accesible por defecto.** WCAG 2.2 AA es el piso, no una revisión final: contraste calculado, foco siempre visible, objetivos táctiles suficientes, teclado completo, semántica nativa antes que ARIA.
7. **Movimiento como confirmación, no como adorno.** Las transiciones explican un cambio de estado y se desactivan con `prefers-reduced-motion`.

## 2. Tono visual

- **Transmite:** tecnología, seguridad, profesionalismo, formación especializada, confianza institucional.
- **Recursos permitidos:** composición tipográfica de gran escala en el sitio público; etiquetas en monoespaciada mayúscula ("MÓDULO 02 · LECCIÓN 04"); líneas de 1 px; una retícula de líneas finas de bajo contraste como único motivo gráfico, solo en la cabecera del sitio público y en el certificado; bandas de superficie "tinta" (oscura) para alternar ritmo en el sitio público.
- **Recursos excluidos:** degradados, brillos, vidrio esmerilado, sombras en tarjetas, ilustraciones genéricas de stock, fotos de "hackers" encapuchados, contadores animados, carruseles automáticos, íconos decorativos sin función.
- **Imágenes:** solo material real provisto por la academia (fotos de instructores, portadas de curso). Si falta, se aplica el tratamiento de dato faltante (sección 12).

## 3. Color

### 3.1 Estrategia

- Un solo color de marca provisional: **azul cobalto** (`brand`). Se usa para acciones primarias, enlaces, selección, progreso y foco. No se usa como fondo de grandes áreas, salvo en el botón primario.
- Neutros fríos para texto, superficies y bordes.
- Superficie "tinta" casi negra para bandas editoriales del sitio público, el pie y el marco del reproductor de video.
- Colores semánticos solo para comunicar estado. Nunca se usan como decoración ni como único indicador: siempre van con texto o ícono (WCAG 1.4.1).
- **Modo de color:** Fase 1 se implementa solo en modo claro. Justificación: el contenido es mayormente lectura, formularios y tablas; un modo oscuro completo duplica la verificación de contraste y QA de todas las pantallas sin estar pedido en la Propuesta §04. Los tokens se definen como variables semánticas para poder agregar un modo oscuro después sin tocar componentes. La decisión queda abierta para el usuario (ver `decisiones-visuales-provisionales.md`, DV-04).

### 3.2 Paleta base (primitivos)

| Primitivo | Hex | Uso principal |
|---|---|---|
| `white` | `#FFFFFF` | Fondo principal |
| `neutral-50` | `#F8FAFC` | Superficie sutil (fondo de app en campus y administración) |
| `neutral-100` | `#F1F5F9` | Superficie hundida, fila seleccionada neutra, badge neutro |
| `neutral-200` | `#E2E8F0` | Separadores y bordes decorativos, pista de progreso |
| `neutral-300` | `#CBD5E1` | Borde de botón secundario |
| `neutral-400` | `#94A3B8` | Texto deshabilitado; texto secundario sobre tinta |
| `neutral-control` | `#7A8599` | Borde de controles de formulario (requiere 3:1) |
| `neutral-500` | `#64748B` | Texto atenuado (con restricciones, ver 3.4) |
| `neutral-600` | `#475569` | Texto secundario |
| `neutral-700` | `#334155` | Texto de badge neutro, íconos fuertes |
| `neutral-900` | `#0F172A` | Texto principal |
| `ink-950` | `#0B1220` | Superficie tinta (bandas, pie, marco de video) |
| `brand-50` | `#EEF2FC` | Fondo de selección, fondo informativo |
| `brand-300` | `#8FB0FF` | Enlace y foco sobre superficie tinta |
| `brand-600` | `#1F47B8` | Acción primaria, enlace, foco, progreso |
| `brand-700` | `#193A96` | Hover/activo de acción primaria |
| `success-50` | `#EDF7F0` | Fondo de éxito |
| `success-600` | `#15803D` | Ícono y borde de éxito |
| `success-700` | `#166534` | Texto de éxito |
| `warning-50` | `#FEF6E7` | Fondo de advertencia |
| `warning-600` | `#B45309` | Ícono y borde de advertencia |
| `warning-700` | `#92400E` | Texto de advertencia |
| `danger-50` | `#FDF0EF` | Fondo de error |
| `danger-600` | `#B42318` | Texto, ícono, borde de error; botón de peligro |
| `danger-700` | `#912018` | Hover de botón de peligro |

La escala neutra coincide con la escala "slate" de Tailwind (valores probados y conocidos); `neutral-control` es un valor intermedio propio calculado para cumplir 3:1 sobre todas las superficies claras.

### 3.3 Roles semánticos

| Token semántico | Valor | Rol |
|---|---|---|
| `bg-canvas` | `white` | Fondo de página del sitio público; fondo de contenido |
| `bg-subtle` | `neutral-50` | Fondo de aplicación (campus, administración) |
| `bg-sunken` | `neutral-100` | Zonas hundidas, encabezado de tabla, badge neutro |
| `bg-inverse` | `ink-950` | Bandas oscuras, pie, marco de video |
| `bg-selected` | `brand-50` | Ítem de navegación activo, opción elegida |
| `text-primary` | `neutral-900` | Titulares y cuerpo |
| `text-secondary` | `neutral-600` | Descripciones, metadatos |
| `text-muted` | `neutral-500` | Ayudas y marcas de tiempo, solo sobre `bg-canvas` o `bg-subtle` |
| `text-disabled` | `neutral-400` | Controles deshabilitados (exento de contraste por WCAG 1.4.3) |
| `text-inverse` | `white` | Texto sobre tinta o sobre acción primaria |
| `text-inverse-secondary` | `neutral-400` | Texto secundario sobre tinta |
| `text-link` | `brand-600` | Enlaces |
| `text-link-inverse` | `brand-300` | Enlaces sobre tinta |
| `border-subtle` | `neutral-200` | Separadores, bordes de tarjetas y tablas |
| `border-control` | `neutral-control` | Bordes de input, select, checkbox, radio, switch |
| `border-strong` | `neutral-300` | Borde de botón secundario |
| `action-primary` / `-hover` | `brand-600` / `brand-700` | Botón primario |
| `action-danger` / `-hover` | `danger-600` / `danger-700` | Botón de peligro |
| `focus-ring` | `brand-600` | Anillo de foco sobre superficies claras |
| `focus-ring-inverse` | `brand-300` | Anillo de foco sobre tinta |
| `status-success-{bg,fg,icon}` | `success-50` / `success-700` / `success-600` | Completado, aprobado, publicado, activo, certificado válido |
| `status-warning-{bg,fg,icon}` | `warning-50` / `warning-700` / `warning-600` | Borrador, tiempo por agotarse, acción reversible pendiente |
| `status-danger-{bg,fg,icon}` | `danger-50` / `danger-600` / `danger-600` | Error, desaprobado, inactivo, certificado no encontrado |
| `status-info-{bg,fg,icon}` | `brand-50` / `brand-600` / `brand-600` | Información, en curso |
| `status-neutral-{bg,fg}` | `neutral-100` / `neutral-700` | Sin iniciar, sin dato |

"Información" comparte el tono de marca a propósito: reduce la paleta y evita un segundo azul. Se diferencia de la selección por el ícono y el contexto.

### 3.4 Verificación de contraste (WCAG 2.2 AA)

Método: luminancia relativa según WCAG 2.x (canales sRGB linealizados: `c ≤ 0,04045 → c/12,92`; si no `((c+0,055)/1,055)^2,4`; `L = 0,2126 R + 0,7152 G + 0,0722 B`) y razón `(L1 + 0,05) / (L2 + 0,05)`. Valores calculados para esta propuesta, redondeados a dos decimales.

Luminancias usadas: `white` 1,0000 · `neutral-50` 0,9536 · `neutral-100` 0,9085 · `neutral-200` 0,8017 · `neutral-400` 0,3595 · `neutral-control` 0,2321 · `neutral-500` 0,1706 · `neutral-600` 0,0886 · `neutral-700` 0,0514 · `neutral-900` 0,0088 · `ink-950` 0,0061 · `brand-50` 0,8871 · `brand-300` 0,4411 · `brand-600` 0,0826 · `brand-700` 0,0543 · `success-50` 0,9082 · `success-600` 0,1593 · `success-700` 0,0973 · `warning-50` 0,9275 · `warning-600` 0,1591 · `warning-700` 0,0981 · `danger-50` 0,8944 · `danger-600` 0,1097 · `danger-700` 0,0712.

Umbrales: texto normal 4,5:1 · texto grande (≥ 24 px, o ≥ 18,66 px en negrita) 3:1 · componentes de interfaz y foco 3:1 (WCAG 1.4.11 y 2.4.13 como referencia de buena práctica).

**Texto**

| Primer plano | Fondo | Razón | Resultado |
|---|---|---|---|
| `neutral-900` | `white` | 17,85 | AA y AAA |
| `neutral-900` | `neutral-50` | 17,06 | AA y AAA |
| `neutral-900` | `neutral-100` | 16,30 | AA y AAA |
| `neutral-900` | `brand-50` | 15,93 | AA y AAA |
| `neutral-600` | `white` | 7,58 | AA y AAA |
| `neutral-600` | `neutral-50` | 7,24 | AA y AAA |
| `neutral-600` | `neutral-100` | 6,92 | AA |
| `neutral-600` | `brand-50` | 6,76 | AA |
| `neutral-500` | `white` | 4,76 | AA |
| `neutral-500` | `neutral-50` | 4,55 | AA (margen mínimo) |
| `neutral-500` | `neutral-100` | 4,34 | **No cumple**: prohibido |
| `neutral-700` | `neutral-100` | 9,45 | AA y AAA |
| `brand-600` | `white` | 7,92 | AA y AAA |
| `brand-600` | `neutral-50` | 7,57 | AA y AAA |
| `brand-600` | `neutral-100` | 7,23 | AA y AAA |
| `brand-600` | `brand-50` | 7,07 | AA y AAA |
| `brand-700` | `brand-50` | 8,98 | AA y AAA |
| `brand-700` | `white` | 10,06 | AA y AAA |
| `white` | `brand-600` (botón primario) | 7,92 | AA y AAA |
| `white` | `brand-700` (hover) | 10,06 | AA y AAA |
| `white` | `danger-600` (botón peligro) | 6,57 | AA |
| `white` | `danger-700` (hover) | 8,66 | AA y AAA |
| `success-700` | `success-50` | 6,51 | AA |
| `success-700` | `white` | 7,13 | AA y AAA |
| `success-600` | `white` | 5,02 | AA |
| `warning-700` | `warning-50` | 6,60 | AA |
| `warning-700` | `white` | 7,09 | AA y AAA |
| `warning-600` | `white` | 5,02 | AA |
| `danger-600` | `danger-50` | 5,91 | AA |
| `danger-600` | `white` | 6,57 | AA |
| `danger-600` | `neutral-50` | 6,28 | AA |
| `white` | `ink-950` | 18,72 | AA y AAA |
| `neutral-400` | `ink-950` | 7,30 | AA y AAA |
| `brand-300` | `ink-950` | 8,76 | AA y AAA |

**Componentes y foco (mínimo 3:1)**

| Elemento | Contra | Razón | Resultado |
|---|---|---|---|
| `border-control` | `white` | 3,72 | Cumple |
| `border-control` | `neutral-50` | 3,56 | Cumple |
| `border-control` | `neutral-100` | 3,40 | Cumple |
| Foco `brand-600` | `white` | 7,92 | Cumple |
| Foco `brand-600` | `neutral-50` | 7,57 | Cumple |
| Foco `brand-300` | `ink-950` | 8,76 | Cumple |
| Relleno de progreso `brand-600` | pista `neutral-200` | 6,42 | Cumple |
| Ícono `success-600` / `warning-600` | `white` | 5,02 | Cumple |

Notas:
- `neutral-400` sobre fondos claros da 2,56:1 contra `white`: solo para estados deshabilitados, nunca para información.
- La pista de progreso `neutral-200` contra `white` es 1,23:1; por eso la barra de progreso siempre va acompañada del porcentaje en texto.
- El borde `neutral-300` del botón secundario no llega a 3:1; el botón se identifica por su texto (criterio admitido por WCAG 1.4.11). Los controles de formulario sí usan `border-control`.
- Cualquier par nuevo se calcula antes de usarse. Si llegan colores oficiales, esta tabla se recalcula completa.

## 4. Tipografía

### 4.1 Familias

| Rol | Familia | Licencia | Uso |
|---|---|---|---|
| Sans (interfaz y lectura) | **IBM Plex Sans** | SIL Open Font License 1.1 | Todo el texto de interfaz, titulares y cuerpo |
| Mono (técnica) | **IBM Plex Mono** | SIL Open Font License 1.1 | Etiquetas de sección, metadatos, códigos de certificado, duraciones, identificadores, contenido técnico en lecciones |

Motivo: familia diseñada para entornos técnicos e institucionales, con sans y mono del mismo sistema (coherencia sin mezclar diseñadores), buena legibilidad en pantalla y licencia libre. Alternativas evaluadas en `decisiones-visuales-provisionales.md` (DV-05).

Carga: autoalojada mediante `next/font` (los archivos se sirven desde el propio dominio; sin solicitudes a terceros en tiempo de ejecución). Pesos: Sans 400, 500, 600; Mono 400, 500. Sin cursivas salvo 400 italic de Sans para énfasis en textos largos. `font-display: swap` y fuentes de respaldo métricamente ajustadas (`next/font` lo resuelve). **Requiere aprobación** por ser una fuente externa al repositorio (rol `ux-ui`, límites).

Pila de respaldo: `"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif` y `"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`.

Números tabulares en tablas, progreso y temporizador: `font-variant-numeric: tabular-nums`. Verificar en implementación que la familia lo soporte; si no, usar Plex Mono en columnas numéricas.

### 4.2 Escala tipográfica

Base 16 px. Unidades en `rem`. Los tamaños "display" a "h2" bajan en mobile (< 768 px).

| Token | Desktop | Mobile | Interlineado | Peso | Tracking | Uso |
|---|---|---|---|---|---|---|
| `display` | 3.5rem (56) | 2.5rem (40) | 1.05 | 600 | -0.02em | Titular de la página de inicio (solo sitio público) |
| `h1` | 2.25rem (36) | 1.875rem (30) | 1.15 | 600 | -0.015em | Título de página |
| `h2` | 1.75rem (28) | 1.5rem (24) | 1.2 | 600 | -0.01em | Sección |
| `h3` | 1.25rem (20) | 1.25rem | 1.35 | 600 | 0 | Subsección, título de módulo |
| `h4` | 1.125rem (18) | 1.125rem | 1.4 | 600 | 0 | Grupo, título de tarjeta |
| `body-lg` | 1.125rem (18) | 1.0625rem (17) | 1.65 | 400 | 0 | Lectura larga en sitio público y descripciones de lección |
| `body` | 1rem (16) | 1rem | 1.6 | 400 | 0 | Texto general |
| `body-sm` | 0.875rem (14) | 0.875rem | 1.5 | 400 | 0 | Tablas de administración, metadatos, ayudas |
| `caption` | 0.8125rem (13) | 0.8125rem | 1.45 | 400 | 0 | Marcas de tiempo, notas al pie |
| `label` | 0.875rem (14) | 0.875rem | 1.4 | 500 | 0 | Etiquetas de formulario y botones |
| `overline` (Mono) | 0.75rem (12) | 0.75rem | 1.4 | 500 | 0.08em, mayúsculas | Etiquetas de sección y metadatos técnicos |
| `code` (Mono) | 0.875rem (14) | 0.875rem | 1.6 | 400 | 0 | Código, códigos de certificado |

Reglas:
- Ancho de lectura máximo: `68ch` para cuerpo, `56ch` para `body-lg` en columnas editoriales.
- 12 px es el mínimo absoluto y solo para `overline`. Ningún texto de lectura por debajo de 14 px.
- Un `h1` por página. La jerarquía de encabezados no salta niveles.
- Sin texto justificado. Sin texto en mayúsculas salvo `overline`.
- Los textos deben soportar un zoom del 200 % y espaciado de texto aumentado (WCAG 1.4.4 y 1.4.12): sin alturas fijas en contenedores de texto.

## 5. Espaciado y retícula

- Unidad base 4 px. Pasos permitidos (px): 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Corresponden a la escala por defecto de Tailwind (`--spacing: 0.25rem`): `0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32`.
- Ritmo vertical: entre elementos de un grupo 8–12; entre grupos 24–32; entre secciones de aplicación 48; entre secciones del sitio público 80 (mobile 64) a 128 (desktop, solo cabecera).
- Puntos de corte (los de Tailwind): `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. En este sistema: **mobile** < 768, **tablet** 768–1023, **desktop** ≥ 1024.
- Retícula: 4 columnas en mobile (márgenes 16, medianil 16), 8 en tablet (márgenes 32, medianil 24), 12 en desktop (márgenes 32–48, medianil 24).
- Contenedores: sitio público `max-w` 1200 px (75rem); columna editorial 720 px (45rem); campus 1200 px, vista de lección con contenido principal de hasta 960 px; administración fluido hasta 1440 px.
- Objetivo táctil mínimo: 24 × 24 px (WCAG 2.5.8); objetivo recomendado del sistema: 40 px en desktop, 44 px en mobile para acciones principales.

## 6. Radios

| Token | Valor | Uso |
|---|---|---|
| `radius-none` | 0 | Bandas, tablas, imágenes editoriales |
| `radius-sm` | 4 px | Badges, checkbox, chips, tooltips |
| `radius-md` | 6 px | Botones, inputs, selects, menús |
| `radius-lg` | 8 px | Tarjetas, paneles, diálogos, reproductor |
| `radius-full` | 9999 px | Avatares, pista de la barra de progreso, switch |

Radios chicos a propósito: aspecto preciso y técnico. No se combinan radios distintos en un mismo componente salvo anidamiento (radio interno = externo − separación).

## 7. Bordes

- Ancho único de 1 px para bordes y separadores. 2 px solo para el anillo de foco y el indicador de pestaña o de navegación activa.
- Separadores horizontales (`border-subtle`) reemplazan a las tarjetas en listas, temarios, FAQ y paneles.
- Error de campo: borde `danger-600` 1 px más mensaje de texto e ícono (el color nunca es la única señal).

## 8. Elevación

Solo las capas flotantes tienen sombra. Las tarjetas y paneles no.

| Token | Valor | Uso |
|---|---|---|
| `shadow-none` | none | Todo por defecto |
| `shadow-popover` | `0 1px 2px rgb(15 23 42 / 0.06), 0 4px 12px rgb(15 23 42 / 0.08)` | Menús, selects personalizados, tooltips, toasts |
| `shadow-dialog` | `0 12px 32px rgb(15 23 42 / 0.16)` | Diálogos y paneles laterales |
| `overlay` | `rgb(11 18 32 / 0.55)` | Fondo detrás de diálogos y paneles móviles |

Capas (`z-index`): base 0 · encabezado fijo 10 · menú desplegable 20 · overlay 30 · diálogo 40 · toast 50.

## 9. Iconografía

- Set propuesto: **Lucide** (licencia ISC), por trazo uniforme, cobertura amplia y uso como SVG por ícono sin dependencias de UI. **Requiere aprobación** como dependencia. Alternativa sin dependencia: copiar solo los SVG necesarios a `src/` respetando la licencia; la decide `architect` con el director.
- Trazo 1.5 px, extremos redondeados. Tamaños: 16 px (en línea con `body-sm`), 20 px (por defecto), 24 px (navegación y estados vacíos).
- Color heredado del texto (`currentColor`).
- Íconos decorativos: `aria-hidden="true"`. Botones solo con ícono: `aria-label` obligatorio y tooltip visible al foco y al hover.
- Uso funcional, no decorativo. No se usan candados, escudos ni calaveras como ornamento; el candado se reserva para indicar contenido restringido.
- Íconos de tipo de material (video, PDF, documento, presentación, imagen, enlace externo) siempre acompañados de la etiqueta del tipo.

## 10. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `duration-fast` | 120 ms | Hover, cambio de color, foco |
| `duration-base` | 180 ms | Menús, pestañas, acordeón, toasts |
| `duration-slow` | 240 ms | Diálogos y paneles laterales |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Entradas y cambios |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Salidas |

Reglas:
- Se animan solo `opacity`, `transform` (desplazamientos ≤ 8 px, escala ≥ 0.98) y colores.
- Sin animaciones en bucle salvo el indicador de carga. Sin reproducción automática de video. Sin parallax. Sin contadores animados.
- Botón presionado: sin escala; solo cambio de color.
- **`prefers-reduced-motion: reduce`**: se eliminan desplazamientos y escalas, las transiciones quedan en ≤ 1 ms o un fundido de opacidad, el brillo animado del skeleton se reemplaza por un bloque estático y el desplazamiento suave de la página se desactiva.
- Nada parpadea más de tres veces por segundo (WCAG 2.3.1).

## 11. Foco y teclado

- Anillo de foco: contorno de 2 px `focus-ring` con separación de 2 px (`outline-offset: 2px`), visible con `:focus-visible`. Sobre tinta, `focus-ring-inverse`. Nunca `outline: none` sin reemplazo.
- El elemento con foco no queda tapado por el encabezado fijo ni por toasts (WCAG 2.4.11): `scroll-padding-top` igual a la altura del encabezado.
- Enlace "Saltar al contenido" como primer elemento enfocable de cada layout.
- Orden de foco igual al orden visual.

## 12. Datos y contenido faltante

Regla general: nunca se inventa un dato. Lo que no existe se omite o se muestra explícitamente como no disponible.

| Situación | Tratamiento |
|---|---|
| Campo opcional sin valor en una ficha (p. ej., duración no cargada) | Se omite la fila completa en la vista pública. En administración se muestra "Sin completar" en `text-muted` con enlace a editar. |
| Dato numérico sin valor en una tabla | Guion largo "—" con `aria-label="Sin dato"`. Un cero real se muestra como "0"; nunca se confunden. |
| Portada de curso faltante | Portada tipográfica: fondo `bg-sunken`, título del curso en `h4` y la retícula de líneas finas. No es una imagen de relleno ni simula una foto. |
| Foto de instructor faltante | Avatar con iniciales del nombre real, fondo `neutral-100`, texto `neutral-700`. |
| Sección del sitio público sin contenido (p. ej., no hay instructores publicados) | La sección no se muestra y se quita de la navegación. No se publican textos tipo "próximamente" sin aprobación (`CLAUDE.md` §8). |
| Indicador del panel de administración sin datos todavía | Muestra "0" si el conteo real es cero; muestra "—" con la nota "Se calcula cuando haya actividad" si el indicador no es aplicable. |
| Contenido de desarrollo | Los textos provisionales en entornos de desarrollo llevan el prefijo visible `[PLACEHOLDER]` y nunca llegan a producción. |

## 13. Tokens para Tailwind

Formato de referencia en CSS para Tailwind CSS v4 (`@theme`), con espacios de nombres que generan utilidades (`bg-*`, `text-*`, `border-*`, `rounded-*`, `shadow-*`, `font-*`, `ease-*`). La ubicación del archivo y la versión de Tailwind las define `architect`; si se usa Tailwind v3, los mismos valores se trasladan a `theme.extend` en la configuración. Este bloque no es todavía el archivo de tokens: se crea en la etapa de fundación, una vez aprobado.

```css
@theme {
  --font-sans: "IBM Plex Sans", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;

  --color-white: #ffffff;
  --color-neutral-50: #f8fafc;
  --color-neutral-100: #f1f5f9;
  --color-neutral-200: #e2e8f0;
  --color-neutral-300: #cbd5e1;
  --color-neutral-400: #94a3b8;
  --color-neutral-control: #7a8599;
  --color-neutral-500: #64748b;
  --color-neutral-600: #475569;
  --color-neutral-700: #334155;
  --color-neutral-900: #0f172a;
  --color-ink-950: #0b1220;
  --color-brand-50: #eef2fc;
  --color-brand-300: #8fb0ff;
  --color-brand-600: #1f47b8;
  --color-brand-700: #193a96;
  --color-success-50: #edf7f0;
  --color-success-600: #15803d;
  --color-success-700: #166534;
  --color-warning-50: #fef6e7;
  --color-warning-600: #b45309;
  --color-warning-700: #92400e;
  --color-danger-50: #fdf0ef;
  --color-danger-600: #b42318;
  --color-danger-700: #912018;

  --color-canvas: var(--color-white);
  --color-subtle: var(--color-neutral-50);
  --color-sunken: var(--color-neutral-100);
  --color-inverse: var(--color-ink-950);
  --color-selected: var(--color-brand-50);
  --color-fg: var(--color-neutral-900);
  --color-fg-secondary: var(--color-neutral-600);
  --color-fg-muted: var(--color-neutral-500);
  --color-fg-disabled: var(--color-neutral-400);
  --color-fg-inverse: var(--color-white);
  --color-link: var(--color-brand-600);
  --color-link-inverse: var(--color-brand-300);
  --color-line: var(--color-neutral-200);
  --color-line-strong: var(--color-neutral-300);
  --color-line-control: var(--color-neutral-control);
  --color-action: var(--color-brand-600);
  --color-action-hover: var(--color-brand-700);
  --color-focus: var(--color-brand-600);
  --color-focus-inverse: var(--color-brand-300);

  --text-display: 3.5rem;
  --text-display--line-height: 1.05;
  --text-h1: 2.25rem;
  --text-h1--line-height: 1.15;
  --text-h2: 1.75rem;
  --text-h2--line-height: 1.2;
  --text-h3: 1.25rem;
  --text-h3--line-height: 1.35;
  --text-h4: 1.125rem;
  --text-h4--line-height: 1.4;
  --text-body-lg: 1.125rem;
  --text-body-lg--line-height: 1.65;
  --text-body: 1rem;
  --text-body--line-height: 1.6;
  --text-body-sm: 0.875rem;
  --text-body-sm--line-height: 1.5;
  --text-caption: 0.8125rem;
  --text-caption--line-height: 1.45;
  --text-overline: 0.75rem;
  --text-overline--line-height: 1.4;

  --radius-sm: 4px;
  --radius-md: 6px;
  --radius-lg: 8px;

  --shadow-popover: 0 1px 2px rgb(15 23 42 / 0.06), 0 4px 12px rgb(15 23 42 / 0.08);
  --shadow-dialog: 0 12px 32px rgb(15 23 42 / 0.16);

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

Reglas de uso para `frontend`:
- En componentes se usan los tokens **semánticos** (`bg-subtle`, `text-fg-secondary`, `border-line-control`), no los primitivos. Los primitivos quedan para casos documentados (estados semánticos y badges).
- Prohibidos los valores arbitrarios (`text-[15px]`, `bg-[#123456]`, `p-[13px]`). Si falta un token, se pide a `ux-ui`.
- Los tamaños mobile de `display` a `h2` se aplican con el prefijo responsive (`text-h2 md:text-h1`), definidos en los componentes de tipografía compartidos para no repetir combinaciones.
- La paleta por defecto de Tailwind se desactiva o no se usa (decisión de `architect` en la configuración), para que solo existan colores del sistema.
- Duraciones: `duration-120`, `duration-180`, `duration-240` (utilidades nativas de Tailwind con esos valores).
