# Sistema de diseño: propuesta visual provisional

> **PROVISIONAL.** La institución cliente es **Laboratorio Cliclex ONG** ("Cliclex"). Su paleta y sus tipografías se tomaron del relevamiento de su sitio público (`docs/plan-de-desarrollo/relevamiento-cliclex.md`), no de lineamientos formales (Propuesta §11 y §13, "Identidad institucional"). Todo lo que sigue es una base de trabajo reversible hasta que la institución la valide. Cuando lleguen los lineamientos oficiales se reemplazan los valores de los tokens; los nombres semánticos, las reglas de uso y los criterios de accesibilidad se mantienen. El detalle de cada decisión y su reemplazo está en `decisiones-visuales-provisionales.md` (DV-13 en adelante para la identidad Cliclex).

Alcance: los cuatro entornos de la Propuesta §03 comparten este sistema. Fase 1 cubre sitio público y catálogo, campus del alumno y administración académica. El entorno práctico es Fase 3 (Propuesta §04, "Laboratorios") y solo se prevé.

Documentos relacionados:
- `componentes.md`: inventario de componentes, variantes, estados y accesibilidad.
- `entornos-y-pantallas.md`: layouts, navegación y pantallas de Fase 1 con sus estados.
- `home.md`: especificación de la página principal.
- `decisiones-visuales-provisionales.md`: registro de decisiones provisionales.

---

## 1. Principios de diseño

1. **La tipografía construye la jerarquía.** Tamaño, peso y espacio ordenan la información antes que el color, los recuadros o las sombras. Diseño editorial: titulares claros, columnas de lectura acotadas, líneas finas como separadores.
2. **Sobriedad técnica.** La tecnología se expresa con precisión: retícula estricta, tipografía monoespaciada para metadatos y códigos, un único color de acción. Nada de estética "hacker" (código en cascada, calaveras, verde fosforescente, candados decorativos). El cian institucional es un acento sobre superficies oscuras, no una estética de terminal.
3. **Pocas superficies.** Una tarjeta solo cuando agrupa una unidad accionable e independiente (un programa del catálogo, un curso del alumno). El resto se resuelve con espacio, separadores y listas.
4. **Cada entorno, su prioridad.** Sitio público: presentar con autoridad. Campus: aprender sin distracciones ("qué estudio, dónde quedé, qué sigue"). Administración: operar rápido y sin ambigüedad.
5. **Verdad en la interfaz.** No se muestra un dato que no exista. Lo faltante se ve como faltante (sección 12), nunca se rellena con ejemplos que parezcan reales (`CLAUDE.md` §8).
6. **Accesible por defecto.** WCAG 2.2 AA es el piso, no una revisión final: contraste calculado, foco siempre visible, objetivos táctiles suficientes, teclado completo, semántica nativa antes que ARIA.
7. **Movimiento como confirmación, no como adorno.** Las transiciones explican un cambio de estado y se desactivan con `prefers-reduced-motion`.

## 2. Tono visual

- **Transmite:** protección digital, institución comprometida, formación especializada, investigación, confianza.
- **Recursos permitidos:** composición tipográfica de gran escala en el sitio público; etiquetas en monoespaciada mayúscula ("MÓDULO 02 · LECCIÓN 04"); líneas de 1 px; una retícula de líneas finas de bajo contraste como motivo gráfico (cabecera del sitio público, bloques de áreas de la home y certificado); bandas de superficie petróleo para alternar ritmo en el sitio público; bloques de color plano con la regla de `home.md` §2.
- **Recursos excluidos:** degradados, brillos, vidrio esmerilado, sombras en tarjetas, ilustraciones genéricas de stock, fotos de "hackers" encapuchados, contadores animados, carruseles automáticos, íconos decorativos sin función, stickers o mascotas.
- **Imágenes:** solo material real provisto por la institución (fotos de docentes y autoridades, portadas de programas, imágenes de noticias, capturas reales de la plataforma). Si falta, se aplica el tratamiento de dato faltante (sección 12).

## 3. Color

### 3.1 Estrategia

- **Primario institucional verde** (`brand-600`, `#05644F`): acciones primarias, enlaces, selección, progreso y foco sobre fondos claros. Superficie de gran área solo en los bloques de acento de la home (`home.md` §2).
- **Petróleo** (`petrol-900`, `#043134`): superficie oscura del sitio público (bandas, cabecera de la home, pie), marco del reproductor y tooltips.
- **Acento cian** (`accent-400`, `#00FFFF`): **solo sobre petróleo o sobre verde primario**. Enlaces, foco, palabra destacada del titular y botón primario sobre superficies oscuras. Sobre blanco da 1,25:1: **prohibido como texto, ícono, borde o foco sobre cualquier fondo claro**.
- **Neutros grises** construidos alrededor del texto institucional `#383838` y del secundario `#54595F`.
- Colores semánticos solo para comunicar estado, siempre con texto o ícono (WCAG 1.4.1). Como el primario es verde, **éxito** se diferencia por ícono y texto; **información** usa un azul propio para no confundirse con la marca.
- **Modo de color:** solo modo claro en Fase 1 (DV-04). Los tokens son semánticos para agregar un modo oscuro después sin tocar componentes.

### 3.2 Paleta base (primitivos)

| Primitivo | Hex | Origen | Uso principal |
|---|---|---|---|
| `white` | `#FFFFFF` | — | Fondo principal |
| `neutral-50` | `#F7F8F8` | Derivado | Superficie sutil (fondo de app en campus y administración) |
| `neutral-100` | `#EEF0F0` | Derivado | Superficie hundida, encabezado de tabla, badge neutro, skeleton |
| `neutral-200` | `#DDE1E1` | Derivado | Separadores y bordes decorativos, pista de progreso |
| `neutral-300` | `#C4C9CB` | Derivado | Borde de botón secundario, hover de tarjeta |
| `neutral-400` | `#9AA0A6` | Derivado | Texto deshabilitado; texto secundario sobre petróleo |
| `neutral-control` | `#7B8187` | Derivado | Borde de controles de formulario (requiere 3:1) |
| `neutral-500` | `#6B7076` | Derivado | Texto atenuado (con restricciones, ver 3.4) |
| `neutral-600` | `#54595F` | Cliclex (secundario) | Texto secundario |
| `neutral-700` | `#45494E` | Derivado | Texto de badge neutro, íconos fuertes, iniciales de avatar |
| `neutral-800` | `#383838` | Cliclex (texto) | Texto principal |
| `petrol-700` | `#1A4A4D` | Derivado | Separadores y retícula sobre petróleo (decorativo) |
| `petrol-900` | `#043134` | Cliclex (oscuro) | Superficie oscura |
| `brand-50` | `#E9F4F1` | Derivado | Fondo de selección; texto secundario sobre `brand-600` |
| `brand-600` | `#05644F` | Cliclex (primario) | Acción primaria, enlace, foco, progreso |
| `brand-700` | `#044F3F` | Derivado | Hover/activo de acción primaria; texto de ítem activo |
| `accent-300` | `#80FFFF` | Derivado | Hover del botón primario sobre petróleo |
| `accent-400` | `#00FFFF` | Cliclex (acento) | Acento sobre petróleo o verde |
| `info-50` | `#EEF2FC` | Derivado | Fondo informativo |
| `info-600` | `#1F47B8` | Derivado | Texto, ícono y borde informativo; estado "en curso" |
| `success-50` | `#EDF7F0` | Derivado | Fondo de éxito |
| `success-600` | `#15803D` | Derivado | Ícono y borde de éxito |
| `success-700` | `#166534` | Derivado | Texto de éxito |
| `warning-50` | `#FEF6E7` | Derivado | Fondo de advertencia |
| `warning-600` | `#B45309` | Derivado | Ícono y borde de advertencia |
| `warning-700` | `#92400E` | Derivado | Texto de advertencia |
| `danger-50` | `#FDF0EF` | Derivado | Fondo de error |
| `danger-600` | `#B42318` | Derivado | Texto, ícono, borde de error; botón de peligro |
| `danger-700` | `#912018` | Derivado | Hover de botón de peligro |

Los neutros tienen una temperatura levemente verdosa en las superficies claras (50–200) para armonizar con el primario; los tonos de texto son los institucionales. Se eliminan `neutral-900`, `ink-950` y `brand-300` de la paleta anterior (ver DV-13).

### 3.3 Roles semánticos

| Token semántico | Valor | Rol |
|---|---|---|
| `bg-canvas` | `white` | Fondo de página del sitio público; fondo de contenido |
| `bg-subtle` | `neutral-50` | Fondo de aplicación (campus, administración) |
| `bg-sunken` | `neutral-100` | Zonas hundidas, encabezado de tabla, badge neutro |
| `bg-inverse` | `petrol-900` | Bandas oscuras, pie, marco de video, tooltip |
| `bg-brand` | `brand-600` | Bloque de acento de la home (uso restringido, `home.md` §2) |
| `bg-selected` | `brand-50` | Ítem de navegación activo, opción elegida |
| `text-primary` | `neutral-800` | Titulares y cuerpo |
| `text-secondary` | `neutral-600` | Descripciones, metadatos |
| `text-muted` | `neutral-500` | Ayudas y marcas de tiempo, solo sobre `bg-canvas` o `bg-subtle` |
| `text-disabled` | `neutral-400` | Controles deshabilitados (exento de contraste por WCAG 1.4.3) |
| `text-inverse` | `white` | Texto sobre petróleo o sobre acción primaria |
| `text-inverse-secondary` | `neutral-400` | Texto secundario sobre petróleo (no sobre `bg-brand`) |
| `text-on-brand-secondary` | `brand-50` | Texto secundario sobre `bg-brand` |
| `text-accent` | `accent-400` | Palabra destacada y `overline` sobre petróleo o `bg-brand` |
| `text-link` | `brand-600` | Enlaces |
| `text-link-inverse` | `accent-400` | Enlaces sobre petróleo o `bg-brand` |
| `border-subtle` | `neutral-200` | Separadores, bordes de tarjetas y tablas |
| `border-control` | `neutral-control` | Bordes de input, select, checkbox, radio, switch |
| `border-strong` | `neutral-300` | Borde de botón secundario |
| `border-inverse` | `petrol-700` | Separadores y retícula sobre petróleo |
| `border-inverse-strong` | `neutral-400` | Borde de botón secundario sobre petróleo |
| `action-primary` / `-hover` | `brand-600` / `brand-700` | Botón primario sobre fondos claros |
| `action-inverse` / `-hover` | `accent-400` / `accent-300`, texto `petrol-900` | Botón primario sobre petróleo o `bg-brand` |
| `action-danger` / `-hover` | `danger-600` / `danger-700` | Botón de peligro |
| `focus-ring` | `brand-600` | Anillo de foco sobre superficies claras |
| `focus-ring-inverse` | `accent-400` | Anillo de foco sobre petróleo y sobre `bg-brand` |
| `status-success-{bg,fg,icon}` | `success-50` / `success-700` / `success-600` | Completado, aprobado, publicado, activo, certificado válido, inscripción abierta |
| `status-warning-{bg,fg,icon}` | `warning-50` / `warning-700` / `warning-600` | Borrador, tiempo por agotarse, acción pendiente |
| `status-danger-{bg,fg,icon}` | `danger-50` / `danger-600` / `danger-600` | Error, desaprobado, certificado no encontrado |
| `status-info-{bg,fg,icon}` | `info-50` / `info-600` / `info-600` | Información, en curso |
| `status-neutral-{bg,fg}` | `neutral-100` / `neutral-700` | Sin iniciar, sin dato, inactivo, inscripción cerrada |

### 3.4 Verificación de contraste (WCAG 2.2 AA)

Método: luminancia relativa según WCAG 2.x (canales sRGB linealizados: `c ≤ 0,04045 → c/12,92`; si no `((c+0,055)/1,055)^2,4`; `L = 0,2126 R + 0,7152 G + 0,0722 B`) y razón `(L1 + 0,05) / (L2 + 0,05)`. Valores calculados por `ux-ui`, redondeados a dos decimales. Los cinco colores institucionales coinciden con los contrastes verificados por el director en el relevamiento.

Luminancias: `white` 1,0000 · `neutral-50` 0,9369 · `neutral-100` 0,8679 · `neutral-200` 0,7466 · `neutral-300` 0,5782 · `neutral-400` 0,3476 · `neutral-control` 0,2166 · `neutral-500` 0,1602 · `neutral-600` 0,0986 · `neutral-700` 0,0658 · `neutral-800` 0,0396 · `petrol-900` 0,0247 · `brand-50` 0,8838 · `brand-600` 0,0971 · `brand-700` 0,0598 · `accent-300` 0,8333 · `accent-400` 0,7874 · `info-50` 0,8871 · `info-600` 0,0826 · `success-50` 0,9082 · `success-600` 0,1593 · `success-700` 0,0973 · `warning-50` 0,9275 · `warning-600` 0,1591 · `warning-700` 0,0981 · `danger-50` 0,8944 · `danger-600` 0,1097 · `danger-700` 0,0712.

Umbrales: texto normal 4,5:1 · texto grande (≥ 24 px, o ≥ 18,66 px en negrita) 3:1 · componentes de interfaz y foco 3:1.

**Texto sobre fondos claros**

| Primer plano | Fondo | Razón | Resultado |
|---|---|---|---|
| `neutral-800` | `white` | 11,73 | AA y AAA |
| `neutral-800` | `neutral-50` | 11,02 | AA y AAA |
| `neutral-800` | `neutral-100` | 10,25 | AA y AAA |
| `neutral-800` | `brand-50` | 10,43 | AA y AAA |
| `neutral-600` | `white` | 7,07 | AA y AAA |
| `neutral-600` | `neutral-50` | 6,64 | AA |
| `neutral-600` | `neutral-100` | 6,18 | AA |
| `neutral-600` | `brand-50` | 6,28 | AA |
| `neutral-500` | `white` | 4,99 | AA |
| `neutral-500` | `neutral-50` | 4,69 | AA |
| `neutral-500` | `neutral-100` | 4,37 | **No cumple**: prohibido |
| `neutral-500` | `brand-50` | 4,44 | **No cumple**: prohibido |
| `neutral-700` | `neutral-100` | 7,93 | AA y AAA |
| `brand-600` | `white` | 7,14 | AA y AAA |
| `brand-600` | `neutral-50` | 6,71 | AA |
| `brand-600` | `neutral-100` | 6,24 | AA |
| `brand-600` | `brand-50` | 6,35 | AA |
| `brand-700` | `white` | 9,56 | AA y AAA |
| `brand-700` | `brand-50` | 8,51 | AA y AAA |
| `info-600` | `info-50` | 7,07 | AA y AAA |
| `info-600` | `white` | 7,92 | AA y AAA |
| `success-700` | `success-50` | 6,51 | AA |
| `warning-700` | `warning-50` | 6,60 | AA |
| `danger-600` | `danger-50` | 5,91 | AA |
| `danger-600` | `white` | 6,57 | AA |
| `danger-600` | `neutral-50` | 6,18 | AA |
| `accent-400` | `white` | 1,25 | **No cumple**: prohibido en cualquier fondo claro |

**Texto sobre superficies de color**

| Primer plano | Fondo | Razón | Resultado |
|---|---|---|---|
| `white` | `brand-600` (botón primario, bloque de acento) | 7,14 | AA y AAA |
| `white` | `brand-700` (hover) | 9,56 | AA y AAA |
| `brand-50` | `brand-600` | 6,35 | AA |
| `accent-400` | `brand-600` | 5,69 | AA |
| `neutral-400` | `brand-600` | 2,70 | **No cumple**: no usar `text-inverse-secondary` sobre `bg-brand` |
| `white` | `petrol-900` | 14,06 | AA y AAA |
| `neutral-400` | `petrol-900` | 5,32 | AA |
| `accent-400` | `petrol-900` | 11,21 | AA y AAA |
| `petrol-900` | `accent-400` (botón primario inverso) | 11,21 | AA y AAA |
| `petrol-900` | `accent-300` (hover) | 11,82 | AA y AAA |
| `white` | `danger-600` (botón peligro) | 6,57 | AA |
| `white` | `danger-700` (hover) | 8,66 | AA y AAA |
| `white` | `info-600` | 7,92 | AA y AAA |

**Componentes y foco (mínimo 3:1)**

| Elemento | Contra | Razón | Resultado |
|---|---|---|---|
| `border-control` | `white` | 3,94 | Cumple |
| `border-control` | `neutral-50` | 3,70 | Cumple |
| `border-control` | `neutral-100` | 3,44 | Cumple |
| `border-control` | `brand-50` | 3,50 | Cumple |
| Foco `brand-600` | `white` | 7,14 | Cumple |
| Foco `brand-600` | `neutral-50` | 6,71 | Cumple |
| Foco `accent-400` | `petrol-900` | 11,21 | Cumple |
| Foco `accent-400` | `brand-600` | 5,69 | Cumple |
| Borde `neutral-400` (secundario sobre petróleo) | `petrol-900` | 5,32 | Cumple |
| Botón `accent-400` | `petrol-900` | 11,21 | Cumple |
| Relleno de progreso `brand-600` | pista `neutral-200` | 5,41 | Cumple |
| Ícono `success-600` / `warning-600` | `white` | 5,02 | Cumple |

Notas:
- El botón primario verde sobre petróleo daría 1,97:1 de borde; por eso sobre superficies oscuras el primario es `action-inverse` (cian con texto petróleo).
- `neutral-400` sobre blanco da 2,64:1: solo para estados deshabilitados.
- La pista `neutral-200` contra `white` es 1,26:1; la barra de progreso siempre va con el porcentaje en texto.
- El borde `neutral-300` del botón secundario no llega a 3:1; el botón se identifica por su texto (WCAG 1.4.11). Los controles de formulario usan `border-control`.
- `petrol-700` sobre `petrol-900` es decorativo (separadores y retícula); nunca transmite información.
- Cualquier par nuevo se calcula antes de usarse.

## 4. Tipografía

### 4.1 Familias

| Rol | Familia | Licencia | Uso |
|---|---|---|---|
| Títulos | **Work Sans** | SIL Open Font License 1.1 | `display` a `h4` |
| Texto e interfaz | **Roboto** | Libre (verificar al incorporar la versión del paquete: SIL OFL 1.1 o Apache 2.0, ambas compatibles) | Cuerpo, etiquetas, botones, tablas |
| Técnica | **Roboto Mono** | Libre (misma verificación) | `overline`, metadatos, códigos de certificado, duraciones, identificadores, contenido técnico en lecciones |

Motivo: Work Sans y Roboto son las tipografías del sitio de Cliclex (relevamiento). Se agrega Roboto Mono porque el sistema necesita una monoespaciada para códigos de certificado (lectura sin ambigüedad entre caracteres), duraciones y etiquetas técnicas; al ser de la misma familia que Roboto, mantiene métricas y carácter coherentes y evita sumar un tercer diseñador. Roboto Slab, que aparece como secundaria en el sitio, no se adopta: un serif adicional no aporta función en la interfaz.

Carga: autoalojada mediante `next/font` (sin solicitudes a terceros en tiempo de ejecución). Pesos: Work Sans 500 y 600; Roboto 400, 500 y 400 italic; Roboto Mono 400 y 500. `font-display: swap` y respaldo métricamente ajustado. **Requiere aprobación** como fuente externa al repositorio (DV-14).

Pila de respaldo: `"Work Sans", system-ui, -apple-system, "Segoe UI", sans-serif` · `"Roboto", system-ui, -apple-system, "Segoe UI", Arial, sans-serif` · `"Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace`.

Números tabulares en tablas, progreso y temporizador: `font-variant-numeric: tabular-nums` (Roboto lo soporta); en columnas de códigos, Roboto Mono.

### 4.2 Escala tipográfica

Base 16 px. Unidades en `rem`. Los tamaños `display` a `h2` bajan en mobile (< 768 px).

| Token | Familia | Desktop | Mobile | Interlineado | Peso | Tracking | Uso |
|---|---|---|---|---|---|---|---|
| `display` | Work Sans | 3.5rem (56) | 2.5rem (40) | 1.05 | 500 | -0.025em | Titular de la home (solo sitio público) |
| `h1` | Work Sans | 2.25rem (36) | 1.875rem (30) | 1.15 | 500 | -0.015em | Título de página |
| `h2` | Work Sans | 1.75rem (28) | 1.5rem (24) | 1.2 | 500 | -0.01em | Sección |
| `h3` | Work Sans | 1.25rem (20) | 1.25rem | 1.35 | 600 | 0 | Subsección, título de módulo |
| `h4` | Work Sans | 1.125rem (18) | 1.125rem | 1.4 | 600 | 0 | Grupo, título de tarjeta |
| `body-lg` | Roboto | 1.125rem (18) | 1.0625rem (17) | 1.65 | 400 | 0 | Lectura larga en sitio público y descripciones de lección |
| `body` | Roboto | 1rem (16) | 1rem | 1.6 | 400 | 0 | Texto general |
| `body-sm` | Roboto | 0.875rem (14) | 0.875rem | 1.5 | 400 | 0 | Tablas de administración, metadatos, ayudas |
| `caption` | Roboto | 0.8125rem (13) | 0.8125rem | 1.45 | 400 | 0 | Marcas de tiempo, notas al pie |
| `label` | Roboto | 0.875rem (14) | 0.875rem | 1.4 | 500 | 0 | Etiquetas de formulario y botones |
| `overline` | Roboto Mono | 0.75rem (12) | 0.75rem | 1.4 | 500 | 0.08em, mayúsculas | Etiquetas de sección y metadatos técnicos |
| `code` | Roboto Mono | 0.875rem (14) | 0.875rem | 1.6 | 400 | 0 | Código, códigos de certificado |

Work Sans en 500 sigue el uso del sitio institucional para titulares grandes; 600 en `h3` y `h4` compensa el menor tamaño.

Reglas:
- Ancho de lectura máximo: `68ch` para cuerpo, `56ch` para `body-lg` en columnas editoriales.
- 12 px es el mínimo absoluto y solo para `overline`. Ningún texto de lectura por debajo de 14 px.
- Un `h1` por página. La jerarquía de encabezados no salta niveles.
- Sin texto justificado. Sin texto en mayúsculas salvo `overline`.
- Los textos soportan zoom del 200 % y espaciado aumentado (WCAG 1.4.4 y 1.4.12): sin alturas fijas en contenedores de texto.

## 5. Espaciado y retícula

- Unidad base 4 px. Pasos permitidos (px): 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128. Corresponden a la escala por defecto de Tailwind (`--spacing: 0.25rem`): `0.5, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32`.
- Ritmo vertical: entre elementos de un grupo 8–12; entre grupos 24–32; entre secciones de aplicación 48; entre secciones del sitio público 80 (mobile 64) a 128 (desktop, solo cabecera).
- Puntos de corte (los de Tailwind): `sm` 640, `md` 768, `lg` 1024, `xl` 1280, `2xl` 1536. En este sistema: **mobile** < 768, **tablet** 768–1023, **desktop** ≥ 1024.
- Retícula: 4 columnas en mobile (márgenes 16, medianil 16), 8 en tablet (márgenes 32, medianil 24), 12 en desktop (márgenes 32–48, medianil 24).
- Contenedores: sitio público `max-w` 1200 px (75rem); columna editorial 720 px (45rem); campus 1200 px, vista de lección con contenido principal de hasta 960 px; administración fluido hasta 1440 px.
- Objetivo táctil mínimo: 24 × 24 px (WCAG 2.5.8); objetivo recomendado: 40 px en desktop, 44 px en mobile para acciones principales.

## 6. Radios

| Token | Valor | Uso |
|---|---|---|
| `radius-none` | 0 | Bandas, tablas, imágenes editoriales |
| `radius-sm` | 4 px | Badges, checkbox, chips, tooltips |
| `radius-md` | 6 px | Botones, inputs, selects, menús |
| `radius-lg` | 8 px | Tarjetas, paneles, diálogos, reproductor, bloques de la home |
| `radius-full` | 9999 px | Avatares, pista de la barra de progreso, switch |

No se combinan radios distintos en un mismo componente salvo anidamiento (radio interno = externo − separación).

## 7. Bordes

- Ancho único de 1 px para bordes y separadores. 2 px solo para el anillo de foco y el indicador de pestaña o de navegación activa.
- Separadores horizontales (`border-subtle`, o `border-inverse` sobre petróleo) reemplazan a las tarjetas en listas, temarios, FAQ y paneles.
- Error de campo: borde `danger-600` 1 px más mensaje de texto e ícono.

## 8. Elevación

Solo las capas flotantes tienen sombra.

| Token | Valor | Uso |
|---|---|---|
| `shadow-none` | none | Todo por defecto |
| `shadow-popover` | `0 1px 2px rgb(4 49 52 / 0.06), 0 4px 12px rgb(4 49 52 / 0.08)` | Menús, selects personalizados, tooltips, toasts |
| `shadow-dialog` | `0 12px 32px rgb(4 49 52 / 0.16)` | Diálogos y paneles laterales |
| `overlay` | `rgb(4 49 52 / 0.6)` | Fondo detrás de diálogos y paneles móviles |

Capas (`z-index`): base 0 · encabezado fijo 10 · menú desplegable 20 · overlay 30 · diálogo 40 · toast 50.

## 9. Iconografía

- Set propuesto: **Lucide** (licencia ISC), trazo 1.5 px. **Requiere aprobación** como dependencia (DV-06).
- Tamaños: 16 px (en línea con `body-sm`), 20 px (por defecto), 24 px (navegación y estados vacíos). Color `currentColor`.
- Íconos decorativos: `aria-hidden="true"`. Botones solo con ícono: `aria-label` y tooltip.
- Uso funcional, no decorativo. El candado se reserva para contenido restringido.
- Sobre fondos claros, ningún ícono en `accent-400`.

## 10. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `duration-fast` | 120 ms | Hover, cambio de color, foco |
| `duration-base` | 180 ms | Menús, pestañas, acordeón, toasts, cambio de captura en la home |
| `duration-slow` | 240 ms | Diálogos y paneles laterales |
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Entradas y cambios |
| `ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` | Salidas |

Reglas:
- Se animan solo `opacity`, `transform` (desplazamientos ≤ 8 px, escala ≥ 0.98) y colores.
- Sin animaciones en bucle salvo el indicador de carga. Sin reproducción automática de video. Sin parallax, sin animaciones ligadas al desplazamiento, sin contadores animados.
- **`prefers-reduced-motion: reduce`**: se eliminan desplazamientos y escalas, transiciones ≤ 1 ms o fundido de opacidad, skeleton estático, sin desplazamiento suave.
- Nada parpadea más de tres veces por segundo (WCAG 2.3.1).

## 11. Foco y teclado

- Anillo de foco: contorno de 2 px `focus-ring` con separación de 2 px, visible con `:focus-visible`. Sobre petróleo y sobre `bg-brand`, `focus-ring-inverse` (cian). Nunca `outline: none` sin reemplazo.
- El elemento con foco no queda tapado por el encabezado fijo ni por toasts (WCAG 2.4.11): `scroll-padding-top` igual a la altura del encabezado.
- Enlace "Saltar al contenido" como primer elemento enfocable de cada layout.
- Orden de foco igual al orden visual.

## 12. Datos y contenido faltante

Regla general: nunca se inventa un dato. Lo que no existe se omite o se muestra explícitamente como no disponible.

| Situación | Tratamiento |
|---|---|
| Campo opcional sin valor en una ficha | Se omite la fila completa en la vista pública. En administración, "Sin completar" en `text-muted` con enlace a editar. |
| Dato numérico sin valor en una tabla | "—" con `aria-label="Sin dato"`. Un cero real se muestra como "0". |
| Portada faltante (programa, noticia) | Portada tipográfica: fondo `bg-sunken`, título en `h4` y la retícula de líneas finas. No simula una foto. |
| Foto de persona faltante | Avatar con iniciales del nombre real, `neutral-100` / `neutral-700`. |
| Logo de institución en convenio sin autorización de uso | Nombre de la institución en texto `h4`; nunca un logo descargado sin autorización. |
| Sección del sitio público sin contenido | La sección no se muestra y se quita de la navegación. Sin "próximamente" salvo aprobación (`CLAUDE.md` §8). |
| Indicador sin datos todavía | "0" si el conteo real es cero; "—" con "Se calcula cuando haya actividad" si no aplica. |
| Contenido de desarrollo | Prefijo visible `[PLACEHOLDER]`; nunca llega a producción. |

## 13. Tokens para Tailwind

Formato de referencia para Tailwind CSS v4 (`@theme`). La ubicación del archivo la define `architect`; si se usa v3, los valores se trasladan a `theme.extend`. Este bloque no es todavía el archivo de tokens.

```css
@theme {
  --font-heading: "Work Sans", system-ui, -apple-system, "Segoe UI", sans-serif;
  --font-sans: "Roboto", system-ui, -apple-system, "Segoe UI", Arial, sans-serif;
  --font-mono: "Roboto Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace;

  --color-white: #ffffff;
  --color-neutral-50: #f7f8f8;
  --color-neutral-100: #eef0f0;
  --color-neutral-200: #dde1e1;
  --color-neutral-300: #c4c9cb;
  --color-neutral-400: #9aa0a6;
  --color-neutral-control: #7b8187;
  --color-neutral-500: #6b7076;
  --color-neutral-600: #54595f;
  --color-neutral-700: #45494e;
  --color-neutral-800: #383838;
  --color-petrol-700: #1a4a4d;
  --color-petrol-900: #043134;
  --color-brand-50: #e9f4f1;
  --color-brand-600: #05644f;
  --color-brand-700: #044f3f;
  --color-accent-300: #80ffff;
  --color-accent-400: #00ffff;
  --color-info-50: #eef2fc;
  --color-info-600: #1f47b8;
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
  --color-inverse: var(--color-petrol-900);
  --color-brand-surface: var(--color-brand-600);
  --color-selected: var(--color-brand-50);
  --color-fg: var(--color-neutral-800);
  --color-fg-secondary: var(--color-neutral-600);
  --color-fg-muted: var(--color-neutral-500);
  --color-fg-disabled: var(--color-neutral-400);
  --color-fg-inverse: var(--color-white);
  --color-fg-inverse-secondary: var(--color-neutral-400);
  --color-fg-on-brand-secondary: var(--color-brand-50);
  --color-fg-accent: var(--color-accent-400);
  --color-link: var(--color-brand-600);
  --color-link-hover: var(--color-brand-700);
  --color-link-inverse: var(--color-accent-400);
  --color-line: var(--color-neutral-200);
  --color-line-strong: var(--color-neutral-300);
  --color-line-control: var(--color-neutral-control);
  --color-line-inverse: var(--color-petrol-700);
  --color-line-inverse-strong: var(--color-neutral-400);
  --color-action: var(--color-brand-600);
  --color-action-hover: var(--color-brand-700);
  --color-action-inverse: var(--color-accent-400);
  --color-action-inverse-hover: var(--color-accent-300);
  --color-focus: var(--color-brand-600);
  --color-focus-inverse: var(--color-accent-400);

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

  --shadow-popover: 0 1px 2px rgb(4 49 52 / 0.06), 0 4px 12px rgb(4 49 52 / 0.08);
  --shadow-dialog: 0 12px 32px rgb(4 49 52 / 0.16);

  --ease-standard: cubic-bezier(0.2, 0, 0, 1);
  --ease-exit: cubic-bezier(0.4, 0, 1, 1);
}
```

Reglas de uso para `frontend`:
- En componentes se usan los tokens **semánticos** (`bg-subtle`, `text-fg-secondary`, `border-line-control`, `font-heading`), no los primitivos. Los primitivos quedan para casos documentados (estados semánticos y badges).
- `accent-400` solo se aplica dentro de contenedores `bg-inverse` o `bg-brand-surface`. Revisión de código: cualquier uso de `text-fg-accent`, `text-link-inverse`, `bg-action-inverse` u `outline-focus-inverse` fuera de esos contenedores es un desvío.
- Prohibidos los valores arbitrarios (`text-[15px]`, `bg-[#123456]`). Si falta un token, se pide a `ux-ui`.
- Los tamaños mobile de `display` a `h2` se aplican con el prefijo responsive (`text-h2 md:text-h1`) desde los componentes de tipografía compartidos. Los encabezados usan `font-heading`; el resto hereda `font-sans`.
- La paleta por defecto de Tailwind se desactiva o no se usa (decisión de `architect`).
- Duraciones: `duration-120`, `duration-180`, `duration-240`.
