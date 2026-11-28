# Sistema de diseño: propuesta visual provisional

> **PROVISIONAL.** Nombre provisional: **Academia de Ciberseguridad** (DP-01). El lenguaje visual adapta el de Venti (lintick.com), producto propio del responsable, por su pedido expreso: base oscura, superficies translúcidas, tipografía grotesca pesada, etiquetas monoespaciadas y un único acento. Reemplaza la identidad provisional basada en Cliclex (DV-21). El contenido y la estructura de cada pantalla salen de la Propuesta (`docs/Propuesta.pdf` v1.1) y del ADR 0008; Venti aporta solo el lenguaje visual. El valor definitivo de los tokens se ajusta cuando la institución entregue su identidad (Propuesta §11 y §13); los nombres semánticos, las reglas y la accesibilidad se mantienen.

Alcance: los cuatro entornos de la Propuesta §03 comparten este sistema. Fase 1 cubre sitio público y catálogo, campus del alumno y administración académica. El entorno práctico es Fase 3 y solo se prevé.

Documentos relacionados: `componentes.md`, `entornos-y-pantallas.md`, `home.md`, `decisiones-visuales-provisionales.md`. Tokens implementados en `src/app/globals.css`.

---

## 1. Principios de diseño

1. **La tipografía construye la jerarquía.** Titulares grotescos muy pesados, interletrado cerrado y escala grande; el color y los efectos acompañan, no ordenan.
2. **Oscuridad con intención.** Base casi negra para presentar; superficies apenas más claras con borde fino para agrupar. Nada de negro puro en superficies de lectura.
3. **Un acento, usado con propósito.** El turquesa marca la acción principal, la sección actual, el foco y una sola frase o punto final destacados por pantalla.
4. **Pocas superficies.** Tarjeta solo para unidades accionables independientes (programa, curso). Lo demás: listas con filas separadas por líneas finas.
5. **Mostrar el producto real.** Las capturas del campus en marcos de dispositivo o de vista reemplazan a las ilustraciones, con datos de demostración rotulados.
6. **Verdad en la interfaz.** No se muestra un dato que no exista (`CLAUDE.md` §8); lo faltante se omite (sección 12).
7. **Accesible por defecto.** WCAG 2.2 AA: contraste calculado para cada par, también sobre superficies translúcidas; foco visible; teclado completo.
8. **Efectos discretos.** Desenfoque, elevación de 4 px y subrayados que se dibujan; nunca bucles ni movimiento ligado al desplazamiento. Todo se reduce con `prefers-reduced-motion` y `prefers-reduced-transparency`.

## 2. Temas por entorno

| Entorno | Tema | Motivo |
|---|---|---|
| Sitio público, autenticación y validación de certificados | **Oscuro** (por defecto en `:root`) | Identidad pedida por el responsable; páginas de presentación con lectura breve y mucha imagen y tipografía de escala grande |
| Campus del alumno | **Claro de trabajo** (`data-theme="light"`) con el reproductor sobre `media` negro | Lectura prolongada de descripciones, materiales y cuestionarios: el texto oscuro sobre fondo claro (polaridad positiva) rinde mejor en lectura sostenida para la mayoría de las personas con visión normal y reduce el efecto de halo del texto blanco sobre negro, que se acentúa con astigmatismo |
| Administración académica | **Claro de trabajo** | Tablas densas, formularios largos y revisión de datos: el fondo claro sostiene mejor la exploración de filas y la detección de errores durante jornadas largas |

- Los tres comparten tipografía, radios, espaciado, componentes, acento (en su versión de cada tema) y lenguaje de etiquetas monoespaciadas. El cambio de tema es un cambio de valores de tokens semánticos, no de componentes.
- La barra superior del campus y la administración usa `glass-header` del tema claro.
- Los marcos de vista que muestran el campus dentro de la home oscura son placas en tema claro (`data-theme="light"` anidado): coinciden con la pantalla real.
- Un modo oscuro opcional para campus y administración queda abierto (DV-04): los tokens ya lo permiten.

## 3. Color

### 3.1 Estrategia

- **Base oscura** fría casi negra (`night-950`), nunca negro puro salvo el marco de video (`media`).
- **Acento turquesa** `accent-400` `#30D5C8` en tema oscuro; en tema claro, su versión profunda `accent-600` `#08706B`. Elegido entre verde y cian por la asociación con seguridad y tecnología, diferenciado del verde de éxito y del azul informativo.
- El rojo anaranjado de Venti no se usa.
- Estados semánticos con tono propio por tema, siempre con texto o ícono (WCAG 1.4.1).
- Las líneas del tema oscuro son blanco con transparencia (decorativas); los bordes de controles son sólidos para garantizar 3:1.

### 3.2 Primitivos

| Primitivo | Hex | Uso |
|---|---|---|
| `night-950` | `#05080A` | Fondo de página oscuro; texto sobre acción |
| `night-925` | `#090C0F` | Zonas hundidas en oscuro |
| `night-900` | `#0C1114` | Tarjetas y bandas alternas en oscuro |
| `night-850` | `#141A1E` | Superficie elevada, hover de fila, encabezado de tabla en oscuro |
| `night-700` | `#5A646B` | Texto deshabilitado en oscuro |
| `night-600` | `#6A7075` | Borde de controles en oscuro |
| `night-500` | `#87929A` | Texto atenuado en oscuro |
| `night-300` | `#B3BCC2` | Texto secundario en oscuro |
| `night-50` | `#F2F5F7` | Texto principal en oscuro |
| `mist-50` | `#F7F8F8` | Fondo de app en claro; placa clara en oscuro |
| `mist-100` | `#EEF0F0` | Hundido, badge neutro en claro |
| `mist-200` | `#DDE1E1` | Separadores en claro |
| `mist-300` | `#C4C9CB` | Borde fuerte en claro |
| `mist-400` | `#9AA0A6` | Deshabilitado en claro |
| `mist-control` | `#7B8187` | Borde de controles en claro |
| `mist-500` | `#646E75` | Atenuado en claro |
| `mist-600` | `#4B555C` | Secundario en claro |
| `mist-900` | `#111518` | Texto principal en claro |
| `accent-300` | `#6FE3DA` | Hover de acción en oscuro |
| `accent-400` | `#30D5C8` | Acento en oscuro |
| `accent-50` | `#E6F3F2` | Selección en claro |
| `accent-600` | `#08706B` | Acento en claro |
| `accent-700` | `#065A56` | Hover de acción en claro |
| `success-400` / `warning-400` / `danger-400` / `info-400` | `#4ADE80` / `#FBBF24` / `#F87171` / `#8AB4F8` | Estados en oscuro |
| `danger-300` | `#FCA5A5` | Hover de botón de peligro en oscuro |
| `success-50/600/700`, `warning-50/600/700`, `danger-50/600/700`, `info-50/600` | (tabla anterior, sin cambios) | Estados en claro |

### 3.3 Roles semánticos

| Token | Oscuro | Claro | Rol |
|---|---|---|---|
| `canvas` | `night-950` | `white` | Fondo de página |
| `subtle` | `night-900` | `mist-50` | Banda alterna; fondo de app |
| `surface` | `night-900` | `white` | Tarjetas, paneles |
| `raised` | `night-850` | `white` | Hover, encabezado de tabla, menús |
| `sunken` | `night-925` | `mist-100` | Zonas hundidas |
| `inverse` | `mist-50` | `night-950` | Placa del tema opuesto, tooltip |
| `media` | `black` | `black` | Marco de video |
| `selected` | turquesa 14 % | `accent-50` | Ítem activo, opción elegida |
| `glass` | blanco 4 % | blanco 72 % | Superficie translúcida (sección 8) |
| `glass-header` | `night-950` 72 % | blanco 80 % | Encabezado fijo |
| `fg` / `fg-secondary` / `fg-muted` / `fg-disabled` | `night-50` / `night-300` / `night-500` / `night-700` | `mist-900` / `mist-600` / `mist-500` / `mist-400` | Texto |
| `fg-inverse` | `mist-900` | `night-50` | Texto sobre `inverse` |
| `fg-accent` | `accent-400` | `accent-600` | Frase o punto destacado, `overline` de sección |
| `fg-on-action` | `night-950` | `white` | Texto sobre botón primario |
| `link` / `link-hover` | `accent-400` / `accent-300` | `accent-600` / `accent-700` | Enlaces |
| `line` / `line-strong` / `line-subtle` | blanco 12 / 22 / 7 % | `mist-200` / `mist-300` / `mist-100` | Separadores y bordes decorativos |
| `line-control` | `night-600` | `mist-control` | Borde de controles de formulario |
| `action` / `action-hover` | `accent-400` / `accent-300` | `accent-600` / `accent-700` | Botón primario |
| `action-danger` / `-hover` | `danger-400` / `danger-300` (texto `night-950`) | `danger-600` / `danger-700` (texto blanco) | Peligro |
| `focus` | `accent-400` | `accent-600` | Anillo de foco |
| `status-*` | tono 400 sobre su tono al 12 % | tablas anteriores | Estados |

### 3.4 Contraste verificado (WCAG 2.2 AA)

Método: luminancia relativa WCAG 2.x y razón `(L1 + 0,05) / (L2 + 0,05)`, calculadas por `ux-ui`. Los colores con transparencia se calcularon compuestos sobre el fondo indicado.

Luminancias: `night-950` 0,0023 · `night-900` 0,0053 · `night-850` 0,0098 · `night-700` 0,1235 · `night-600` 0,1594 · `night-500` 0,2804 · `night-300` 0,4944 · `night-50` 0,9090 · `accent-400` 0,5238 · `accent-300` 0,6338 · `accent-600` 0,1272 · `accent-700` 0,0802 · `accent-50` 0,8733 · `mist-900` 0,0072 · `mist-600` 0,0877 · `mist-500` 0,1515 · `success-400` 0,5526 · `warning-400` 0,5790 · `danger-400` 0,3296 · `danger-300` 0,5032 · `info-400` 0,4482.

**Tema oscuro**

| Primer plano | Fondo | Razón | Resultado |
|---|---|---|---|
| `fg` | `canvas` / `surface` / `raised` | 18,34 / 17,34 / 16,03 | AAA |
| `fg-secondary` | `canvas` / `surface` / `raised` | 10,41 / 9,85 / 9,10 | AAA |
| `fg-muted` | `canvas` / `surface` / `raised` | 6,32 / 5,98 / 5,52 | AA |
| `fg-disabled` | `canvas` | 3,32 | Exento (deshabilitado) |
| `accent-400` (texto, enlace, foco) | `canvas` / `surface` / `raised` | 10,98 / 10,38 / 9,59 | AAA |
| `fg-on-action` sobre `action` | — | 10,98 | AAA |
| `fg-on-action` sobre `action-hover` | — | 13,08 | AAA |
| `night-950` sobre `danger-400` / `danger-300` | — | 7,26 / 10,58 | AAA |
| `success-400` | `surface` | 10,90 | AAA |
| `warning-400` | `surface` | 11,37 | AAA |
| `danger-400` | `surface` / estado compuesto (12 % sobre `surface`) | 6,86 / 5,94 | AA |
| `info-400` | `surface` | 9,01 | AAA |
| `line-control` (borde) | `canvas` / `surface` / `raised` | 4,01 / 3,79 / 3,50 | Cumple 3:1 |
| `fg` sobre `glass-header` en el peor caso (fondo blanco detrás) | — | 7,9 | AA |
| `accent-400` sobre `glass-header` en el peor caso | — | 4,8 | AA |
| `fg-muted` sobre `glass-header` en el peor caso | — | 2,7 | **No cumple**: prohibido en el encabezado |

**Tema claro**

| Primer plano | Fondo | Razón | Resultado |
|---|---|---|---|
| `fg` (`mist-900`) | `white` | 18,35 | AAA |
| `fg-secondary` (`mist-600`) | `white` / `mist-50` / `mist-100` | 7,63 / 7,17 / 6,67 | AA |
| `fg-muted` (`mist-500`) | `white` / `mist-50` / `mist-100` | 5,21 / 4,90 / 4,56 | AA |
| `accent-600` (texto, enlace, foco) | `white` / `mist-50` / `accent-50` | 5,93 / 5,57 / 5,21 | AA |
| `white` sobre `action` / `action-hover` | — | 5,93 / 8,06 | AA |
| `fg` | `accent-50` | 16,1 | AAA |
| `line-control` | `white` / `mist-50` / `mist-100` | 3,94 / 3,70 / 3,44 | Cumple 3:1 |
| Estados claros | sus fondos | 5,91 a 7,07 (tablas previas) | AA |

Notas:
- `accent-400` sobre blanco no se calcula porque no se usa: en superficies claras el acento es siempre `accent-600`.
- Las líneas con transparencia son decorativas; ningún control depende de ellas.
- Texto sobre imagen: la zona de texto lleva un velo de `night-950` al 80 % como mínimo. Con fondo blanco detrás, `fg-secondary` da 7,4:1 y `fg` 13:1; con menos velo, el texto secundario no cumple.

## 4. Tipografía

| Rol | Familia | Licencia | Uso |
|---|---|---|---|
| Títulos y texto | **Geist** (400, 500, 600, 700) | SIL Open Font License 1.1 | Todo |
| Técnica | **Geist Mono** (400, 500) | SIL Open Font License 1.1 | `overline`, metadatos, códigos de certificado, duraciones, fechas, identificadores, rutas en los marcos de vista |

Es la tipografía de Venti y ya es libre: no requiere reemplazo. La licencia se verifica en el paquete al incorporarla (archivo `LICENSE` del paquete de Google Fonts). Autoalojada con `next/font` (variables `--font-geist` y `--font-geist-mono`), `font-display: swap`. Sin cursivas propias: el énfasis se resuelve con peso. Reemplaza a Work Sans, Roboto y Roboto Mono (DV-22).

| Token | Desktop | Mobile | Interlineado | Peso | Tracking | Uso |
|---|---|---|---|---|---|---|
| `display` | 4.5rem (72) | 2.75rem (44) | 0.95 | 700 | -0.04em | Titular de la home |
| `h1` | 3rem (48) | 2.25rem (36) | 1.0 | 700 | -0.035em | Título de página |
| `h2` | 2.25rem (36) | 1.75rem (28) | 1.05 | 700 | -0.03em | Sección |
| `h3` | 1.25rem | 1.25rem | 1.3 | 600 | -0.01em | Subsección, título de tarjeta |
| `h4` | 1.0625rem | igual | 1.4 | 600 | 0 | Fila de lista, grupo |
| `body-lg` | 1.125rem | 1.0625rem | 1.6 | 400 | 0 | Bajadas y lectura larga |
| `body` | 1rem | igual | 1.6 | 400 | 0 | General |
| `body-sm` | 0.875rem | igual | 1.5 | 400 | 0 | Tablas, metadatos |
| `caption` | 0.8125rem | igual | 1.45 | 400 | 0 | Leyendas, marcas de tiempo |
| `label` | 0.875rem | igual | 1.4 | 600 | 0 | Botones y etiquetas |
| `overline` (Mono) | 0.75rem | igual | 1.4 | 500 | 0.14em, mayúsculas | Etiquetas de sección |
| `code` (Mono) | 0.875rem | igual | 1.6 | 400 | 0 | Códigos |

Los tamaños mobile se aplican con `text-h1-mobile md:text-h1`. En campus y administración, `h1` usa el tamaño mobile también en desktop (2.25rem) para no restar espacio de trabajo.

**Recursos tipográficos**
- **Punto final de acento:** el nombre "Academia de Ciberseguridad." y los titulares `display` y `h1` del sitio público pueden terminar en un punto en `fg-accent`. Máximo uno por pantalla.
- **Frase destacada:** una línea del titular en `fg-accent` (por ejemplo, la última). No se combina con el punto de acento en el mismo titular.
- Mínimo de texto: 12 px solo para `overline`; lectura nunca debajo de 14 px. Ancho de lectura: `68ch` cuerpo, `56ch` bajadas.

## 5. Espaciado y retícula

- Base 4 px; pasos 0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 128 (`--spacing: 0.25rem`).
- Secciones del sitio público: 96–128 px en desktop, 64 en mobile. Campus: 48. Administración: 32–48.
- Breakpoints: mobile < 768, tablet 768–1023, desktop ≥ 1024. Retícula 4 / 8 / 12 columnas.
- Contenedores: sitio público `max-w-site` 72rem (1152 px); editorial 45rem; lección 60rem; administración 90rem.
- Objetivo táctil mínimo 24 × 24 px; recomendado 40 px desktop y 44 px mobile.

## 6. Radios

| Token | Valor | Uso |
|---|---|---|
| `radius-sm` | 6 px | Badges, chips, tooltips, checkbox |
| `radius-md` | 10 px | Inputs, selects, menús, filas seleccionables |
| `radius-lg` | 14 px | Tarjetas, paneles, marcos de vista, diálogos |
| `radius-xl` | 20 px | Marco de dispositivo, héroe en mobile |
| `radius-full` | 9999 px | **Botones**, avatares, pista de progreso, switch |

## 7. Bordes y líneas

- Bordes de 1 px. Tarjetas oscuras: borde `line` (como sombra de anillo `shadow-card`), sin sombra difusa en reposo.
- Listas: filas separadas por `line`, con línea superior y final.
- Foco e indicadores activos: 2 px.

## 8. Superficies translúcidas y efectos

| Efecto | Definición | Uso permitido |
|---|---|---|
| `glass-header` | Fondo `glass-header` + `backdrop-filter: blur(16px) saturate(1.4)` | Encabezado fijo de todos los entornos |
| `glass` | Fondo `glass`, borde `line`, brillo interno superior de 1 px, `blur(20px) saturate(1.3)` | Buscador del héroe, barra de filtros fija, panel móvil de navegación, chips sobre imágenes |
| Velo de héroe | Imagen real a sangre con velo `night-950`: 80 % en la zona del texto y 45 % en la opuesta, y fundido inferior a `canvas` | Solo el héroe de la home y de las fichas con imagen |
| Halo de acento | Gradiente radial turquesa al 12 % muy desenfocado detrás de un único elemento | Detrás del buscador o del marco de vista principal; máximo uno por pantalla; sin animación |
| `shadow-glow` | Anillo turquesa al 45 % + halo de 32 px | Hover y foco de la tarjeta destacada del héroe |
| Elevación al pasar | `translateY(-4px)` + `shadow-raised`, 300 ms `ease-out-quint` | Tarjetas de programa y marcos de vista enlazados |
| Subrayado que se dibuja | Línea de 1,5 px que crece de 0 a 100 % en 320 ms | Navegación, enlaces de listas, índice de áreas |
| Flecha que avanza | Desplazamiento de 4 px a la derecha | Enlaces "Ver todos" y filas enlazadas |

Reglas:
- Toda superficie translúcida tiene fondo opaco de reemplazo cuando el navegador no admite `backdrop-filter` o el usuario pide `prefers-reduced-transparency: reduce` (implementado en las utilidades `glass` y `glass-header`).
- El contraste del texto sobre una superficie translúcida se calcula con el peor fondo posible detrás (sección 3.4). En el encabezado solo se usan `fg` y `fg-accent`.
- Sin brillos que recorren textos o tarjetas, sin bucles, sin carruseles automáticos, sin aparición ligada al desplazamiento (se excluyen esos efectos de Venti).
- Degradados solo como velo de legibilidad y halo de acento; nunca en textos, botones ni bordes.

## 9. Elevación y capas

| Token | Uso |
|---|---|
| `shadow-card` | Anillo de 1 px `line` en tarjetas |
| `shadow-raised` | Hover de tarjetas, marcos de vista |
| `shadow-popover` | Menús, tooltips, toasts |
| `shadow-dialog` | Diálogos y paneles laterales |
| `overlay` | Detrás de diálogos (negro 70 % en oscuro; `night-950` 55 % en claro) con `blur(4px)` |

Capas: base 0 · encabezado 10 · menú 20 · overlay 30 · diálogo 40 · toast 50.

## 10. Iconografía

Lucide (ISC, ya en dependencias), trazo 1.5 px, 16 / 20 / 24 px, `currentColor`. El ícono de la sección actual de la navegación toma `fg-accent`. Decorativos con `aria-hidden`. Sin candados ni escudos ornamentales.

## 11. Movimiento

| Token | Valor | Uso |
|---|---|---|
| `duration-120` | 120 ms | Color, foco |
| `duration-180` | 180 ms | Menús, pestañas, acordeón |
| `duration-300` | 300 ms | Elevación de tarjetas, subrayados |
| `ease-standard` / `ease-exit` | `cubic-bezier(0.2, 0, 0, 1)` / `(0.4, 0, 1, 1)` | Entradas y salidas |
| `ease-out-quint` | `cubic-bezier(0.22, 1, 0.36, 1)` | Elevación, subrayados, paneles |

- Solo `opacity`, `transform` (≤ 4 px en hover, ≤ 32 px en paneles) y colores.
- `prefers-reduced-motion: reduce`: transiciones y animaciones a 0,01 ms, sin desplazamientos (implementado en la base de `globals.css`).
- Botón presionado: `translateY(1px)`; sin rotaciones.

## 12. Foco y teclado

- Contorno de 2 px `focus` con separación de 2 px en `:focus-visible` (base de `globals.css`). En tema oscuro, turquesa (10,98:1 sobre `canvas`); en claro, `accent-600` (5,93:1 sobre blanco). El cambio es automático por tema.
- `scroll-padding-top` de 72 px para no tapar el foco con el encabezado.
- "Saltar al contenido" como primer elemento enfocable.

## 13. Datos y contenido faltante

| Situación | Tratamiento |
|---|---|
| Campo opcional sin valor | Se omite la fila en la vista pública; "Sin completar" en administración |
| Número sin valor | "—" con `aria-label="Sin dato"`; cero real como "0" |
| Portada faltante | Portada tipográfica: `surface` con el título en `h3` y la retícula de líneas `line-subtle` |
| Foto de persona faltante | Iniciales sobre `raised` |
| Imagen del héroe faltante | Héroe tipográfico sobre `canvas` con el halo de acento; no se usa foto de banco de imágenes |
| Captura del producto faltante | El marco de vista no se renderiza |
| Sección sin contenido | No se muestra ni se enlaza |
| Texto de desarrollo | Prefijo `[PLACEHOLDER]`; nunca llega a producción |

## 14. Tokens implementados

El archivo `src/app/globals.css` contiene: reinicio de la paleta, sombras, radios, tamaños de texto y curvas por defecto de Tailwind; primitivos; tokens semánticos del tema oscuro en `@theme` y su reemplazo en `[data-theme='light']`; escala tipográfica con variantes mobile; contenedores; radios; sombras; desenfoques; curvas; fuentes (`font-sans`, `font-display`, `font-mono` sobre `--font-geist` y `--font-geist-mono`); utilidades `glass` y `glass-header` con sus reemplazos opacos; base mínima (fondo, texto, foco, selección, movimiento reducido).

Reglas para `frontend`:
- Solo tokens semánticos en componentes (`bg-surface`, `text-fg-secondary`, `border-line-control`). Prohibidos los valores arbitrarios y los colores primitivos fuera de casos documentados.
- El tema se fija en el layout de cada entorno: sitio público sin atributo (oscuro); campus y administración con `data-theme="light"` en el contenedor raíz; placas de vista en la home con `data-theme="light"` anidado.
- `frontend` debe definir en `next/font` las variables `--font-geist` y `--font-geist-mono`.
