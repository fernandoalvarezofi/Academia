# Componentes base

> **PROVISIONAL** en lo visual (colores, tipografía y radios dependen de `sistema-de-diseno.md`). La estructura, los estados y las reglas de accesibilidad son definitivos salvo que cambie el alcance.

Componentes propios sobre Tailwind (Propuesta §08: "Tailwind CSS y componentes propios"). Sin librerías de componentes de UI. Se priorizan elementos HTML nativos (`button`, `a`, `input`, `select`, `dialog`, `details`, `table`, `progress`) y se agrega ARIA solo cuando el elemento nativo no alcanza. Viven en la capa compartida de UI (`CLAUDE.md` §3); la ubicación exacta la define `architect`.

Convenciones de este documento:
- **Estados comunes**: reposo, hover, foco visible, activo (presionado), deshabilitado, carga, error. Si un componente no tiene alguno, se indica.
- **Foco visible**: siempre el anillo definido en `sistema-de-diseno.md` §11. No se repite en cada componente.
- **Deshabilitado**: `text-fg-disabled`, fondo `bg-sunken`, borde `line`, cursor `not-allowed`, sin hover. Se prefiere no deshabilitar y explicar el motivo (ver Botón).
- Todo elemento interactivo ejecuta una acción real; si la función no existe, el componente no se renderiza (`CLAUDE.md` §8).

Índice: 1 Botón · 2 Enlace · 3 Campo de texto · 4 Área de texto · 5 Campo de contraseña · 6 Código de verificación (2FA) · 7 Select · 8 Combobox de búsqueda · 9 Checkbox · 10 Radio y opción de respuesta · 11 Switch · 12 Buscador · 13 Filtros · 14 Formulario · 15 Tabla de datos · 16 Lista descriptiva · 17 Paginación · 18 Encabezado del sitio público · 19 Barra lateral · 20 Migas de pan · 21 Pestañas · 22 Acordeón · 23 Temario del curso · 24 Menú desplegable · 25 Diálogo · 26 Diálogo de confirmación · 27 Panel lateral · 28 Toast · 29 Alerta en línea · 30 Badge de estado · 31 Reproductor de video · 32 Lista de materiales · 33 Barra de progreso · 34 Temporizador · 35 Carga de archivos · 36 Estado vacío · 37 Skeleton · 38 Indicador de carga · 39 Avatar · 40 Tarjeta de curso · 41 Indicador numérico · 42 Hilo de mensajes · 43 Tooltip · 44 Encabezado de página · 45 Pie de página · 46 Marco de dispositivo · 47 Bloque de área · 48 Decisión sobre solicitud · 49 Lista de filas con etiqueta · 50 Marco de vista · 51 Selector vertical con vista asociada.

Temas: los valores de los tokens semánticos citados cambian con el tema del entorno (oscuro en el sitio público; claro de trabajo en campus y administración, `sistema-de-diseno.md` §2). Los componentes no tienen variantes por tema.

---

## 1. Botón

**Variantes**

| Variante | Fondo / texto / borde | Uso |
|---|---|---|
| Primario | `action` / `fg-on-action` / sin borde | Una sola acción principal por vista o diálogo. Turquesa con texto oscuro en tema oscuro; verde azulado profundo con texto blanco en tema claro |
| Secundario | transparente / `fg` / anillo interno de 1 px `line-strong` | Acciones alternativas |
| Claro | `inverse` / `fg-inverse` / sin borde | "Ingresar" en el encabezado del sitio público (como en Venti); no compite con el primario |
| Terciario | transparente / `link` / sin borde | Acciones de baja jerarquía, en barras de herramientas |
| Peligro | `action-danger` / `fg-on-danger` / sin borde | Acciones destructivas o de alto impacto, solo dentro del diálogo de confirmación |
| Peligro secundario | transparente / `status-danger-fg` / anillo `line-strong` | Disparador de una acción destructiva fuera del diálogo |

Las variantes inversas anteriores se eliminan: el tema (oscuro o claro) resuelve los valores de cada variante. Forma: píldora (`radius-full`) en todos los tamaños.

**Tamaños**: `sm` 32 px de alto (tablas y barras densas de administración), `md` 40 px (por defecto), `lg` 48 px (sitio público y acciones principales en mobile). Padding horizontal 12 / 16 / 20 px. Texto `label`. Ícono opcional de 16 o 20 px a la izquierda (acción) o derecha (navegación hacia adelante).

**Estados**
- Hover: primario `action-hover`; secundario fondo `raised` y anillo `fg-secondary`; claro con opacidad 0,9; terciario subrayado. Transición `duration-120`.
- Activo: `translateY(1px)`; sin rotación ni escala.
- Carga: se reemplaza el ícono por el indicador de carga de 16 px, el texto cambia a gerundio si aporta ("Guardando…"), el ancho se conserva, `aria-busy="true"` y `aria-disabled="true"`; se bloquea el doble envío.
- Deshabilitado: atributo `disabled` solo si el motivo es evidente en pantalla. Si no, el botón queda activo y al usarlo se explica qué falta (validación del formulario).

**Accesibilidad**
- Siempre `<button type="...">` para acciones y `<a>` para navegación, aunque se vean iguales.
- Botón solo con ícono: `aria-label` descriptivo ("Eliminar lección 3") y tooltip.
- Objetivo mínimo 24 × 24 px; los `sm` en tablas mantienen 32 px de alto.

## 2. Enlace

- En texto corrido: `link`, subrayado permanente (`underline-offset-2`). Hover: `link-hover`. Visitado: sin cambio.
- En navegación o listas: sin subrayado en reposo, subrayado en hover; deben distinguirse por posición y peso.
- Externo (Zoom, Meet, enlaces de materiales): ícono de salida y texto oculto "(se abre en otra pestaña)" cuando abre una pestaña nueva; `rel="noopener noreferrer"`.
- En navegación y filas enlazadas: subrayado de 1,5 px que se dibuja al pasar y flecha que avanza 4 px (`sistema-de-diseno.md` §8).

## 3. Campo de texto

**Anatomía**: etiqueta (siempre visible, encima) · indicador de obligatorio u opcional · campo · texto de ayuda · mensaje de error.

**Medidas**: alto 44 px (48 px en mobile), padding 14 px, `radius-md`, borde `line-control`, fondo `surface`, texto `body`.

**Estados**
- Hover: borde `fg-muted`.
- Foco: anillo de foco; el borde se mantiene.
- Error: borde `danger-600`, ícono de alerta y mensaje en `danger-600` `body-sm` debajo, que dice qué corregir ("Ingresá un correo con el formato nombre@dominio.com").
- Deshabilitado: ver convenciones. Solo lectura: fondo `sunken`, sin borde de control, texto `fg`.
- Éxito: no se marca en verde cada campo; la confirmación es del formulario.

**Accesibilidad**
- `<label for>` asociado. El placeholder nunca reemplaza a la etiqueta.
- Ayuda y error vinculados con `aria-describedby`; `aria-invalid="true"` en error.
- Obligatorio: atributo `required` y marca textual "(obligatorio)" o, si la mayoría son obligatorios, se marcan los opcionales. No solo un asterisco de color.
- `autocomplete` correcto (`email`, `given-name`, `family-name`, `current-password`, `new-password`, `one-time-code`) para cumplir WCAG 1.3.5 y 3.3.7 (no pedir dos veces lo mismo).
- Validación al enviar y al salir del campo; nunca mientras se escribe por primera vez.

## 4. Área de texto

Igual que el campo de texto. Alto inicial de 4 líneas, redimensionable en vertical. Si hay límite de caracteres, contador `caption` que se anuncia solo al acercarse al límite (`aria-live="polite"` a partir del 90 %).

## 5. Campo de contraseña

- Botón "Mostrar" / "Ocultar" dentro del campo (botón real con `aria-pressed`), sin bloquear pegar (WCAG 3.3.8: autenticación accesible).
- En alta y cambio de contraseña: requisitos listados debajo como texto, que se marcan como cumplidos con ícono y texto, no solo color. Los requisitos los define `backend-security`.

## 6. Código de verificación (2FA)

- Un único campo, no seis casillas separadas: `inputmode="numeric"`, `autocomplete="one-time-code"`, `maxlength` según el método, tipografía `code` con `tracking` amplio.
- Permite pegar. Error en línea con intentos restantes si el servidor lo informa.
- Enlace secundario para usar un código de recuperación, si `backend-security` lo define.

## 7. Select

- Se usa el `<select>` nativo estilizado (borde, radio, flecha propia en SVG). Mismas medidas y estados que el campo de texto.
- Para listas largas con búsqueda (más de ~15 opciones o datos remotos), usar el combobox.

## 8. Combobox de búsqueda

Uso: elegir alumno, docente o curso en formularios de administración (inscripción manual, asignación de docentes, nuevo mensaje del administrador).

- Patrón ARIA "combobox" con lista `listbox`. Teclado: flechas para recorrer, Enter para elegir, Escape para cerrar.
- Busca en el servidor con espera de 250 ms tras la última tecla y mínimo 2 caracteres.
- Estados de la lista: cargando ("Buscando…"), sin resultados ("No hay usuarios que coincidan con «texto»"), error ("No se pudo buscar. Reintentar").
- Cada opción muestra dato principal (nombre) y secundario (correo) para distinguir homónimos.
- Cantidad de resultados anunciada con `aria-live="polite"`.

## 9. Checkbox

- Caja de 18 px dentro de un objetivo de 24 px, `radius-sm`, borde `line-control`. Marcado: fondo `action`, tilde blanca. Indeterminado: guion.
- La etiqueta es clickeable. Grupos dentro de `<fieldset>` con `<legend>`.

## 10. Radio y opción de respuesta

- Radio estándar: círculo de 18 px, borde `line-control`, punto `action` al marcar. Grupos en `<fieldset>` con `<legend>`.
- **Opción de respuesta de cuestionario** (opción múltiple y verdadero/falso): fila completa clickeable de alto mínimo 48 px, borde `line`, `radius-md`, radio nativo visible a la izquierda. Seleccionada: fondo `selected`, borde `focus`. La pregunta es la `<legend>`.
- En la revisión del resultado (si la configuración del cuestionario permite mostrarla; a confirmar con `product-analyst`): correcta con ícono y texto "Correcta" en `success-700`; incorrecta con ícono y texto "Incorrecta" en `danger-600`. Nunca solo color.

## 11. Switch

- Solo para ajustes que se aplican al instante (p. ej., activar o desactivar un usuario dentro de su ficha, si el flujo no requiere confirmación). Para formularios con botón Guardar se usa checkbox.
- `role="switch"` sobre `button` con `aria-checked`. Texto visible del estado ("Activo" / "Inactivo") junto al control.

## 12. Buscador

- Campo con ícono de lupa a la izquierda, botón para limpiar a la derecha cuando hay texto, `type="search"` dentro de un `<form role="search">`.
- Catálogo público: búsqueda al enviar y también con espera de 300 ms; el término queda en la URL (compartible e indexable según `architect`).
- Resultados anunciados: "12 cursos encontrados" con `aria-live="polite"`.

## 13. Filtros

Uso: catálogo público (facetas a definir por `product-analyst`; la Propuesta §04 pide "búsqueda y filtros" sin detallar cuáles) y listados de administración (estado, rol, curso).

- Desktop (catálogo): columna izquierda de 240 px con grupos de checkbox o radio, cada grupo en `<fieldset>`. Administración: barra horizontal de selects sobre la tabla.
- Tablet y mobile: botón "Filtros (n)" que abre un panel lateral; botón "Ver resultados" al pie del panel.
- Filtros activos: chips debajo del buscador con botón para quitar cada uno ("Quitar filtro: Nivel inicial") y "Limpiar filtros".
- Los filtros se reflejan en la URL.

## 14. Formulario

- Una columna. Ancho máximo 560 px en formularios simples; en el editor de cursos, columna principal de 720 px y columna lateral de 280 px para estado y publicación (desktop).
- Secciones con `h3` y separadores, no tarjetas.
- Botones al final, alineados a la izquierda: primario primero, secundario "Cancelar" después. En mobile, ancho completo.
- Error al enviar: alerta en línea arriba del formulario con el resumen ("Revisá 2 campos") y enlaces a cada campo; el foco va a la alerta. Errores de servidor: mensaje genérico sin detalles internos (`CLAUDE.md` §4).
- Éxito: toast y, si corresponde, redirección. Cambios sin guardar al salir: diálogo de confirmación.

## 15. Tabla de datos

Uso: administración (usuarios, cursos, inscripciones, reportes, registro de acciones).

- `<table>` semántica con `<caption>` (visible o solo para lectores), `<th scope>`. Texto `body-sm`, filas de 48 px (densa: 40 px), separadores horizontales `line`, sin líneas verticales ni cebra. Encabezado con fondo `sunken`, texto `fg-secondary` `label`.
- Números alineados a la derecha con `tabular-nums`; texto a la izquierda.
- Orden por columna: botón en el encabezado con ícono y `aria-sort` en el `<th>`.
- Acciones por fila: enlace principal en la celda del nombre; resto en un menú desplegable "Acciones para {nombre}".
- Sin selección múltiple ni acciones masivas en Fase 1 (inscripción masiva es Fase 2, Propuesta §04).
- Encabezado fijo al desplazar. Desplazamiento horizontal contenido en la tabla en tablet, con la primera columna fija.
- Mobile: cada fila se transforma en un bloque de lista (nombre como título, 2–3 datos clave como `dl`, menú de acciones). No se reduce la tabla hasta volverla ilegible.
- Estados: carga (skeleton de 5 filas con la estructura de columnas), vacío (estado vacío dentro del área de la tabla, distinguiendo "todavía no hay" de "ningún resultado con estos filtros"), error (alerta en línea con "Reintentar").

## 16. Lista descriptiva

`<dl>` en dos columnas (desktop) o apilada (mobile) para fichas: datos del alumno, del curso, del certificado. Término en `body-sm` `fg-secondary`, valor en `body` `fg`. Valores faltantes según `sistema-de-diseno.md` §12.

## 17. Paginación

- `<nav aria-label="Paginación">` con Anterior, números (con elipsis cuando hay más de 7 páginas), Siguiente. Página actual con `aria-current="page"`, fondo `selected`, texto `fg-accent`.
- Texto de contexto: "Mostrando 21–40 de 132".
- Mobile: solo Anterior, "Página 2 de 7" y Siguiente.
- En administración, selector de tamaño de página (20, 50, 100) si `architect` lo admite. Paginación en el servidor (`CLAUDE.md` §5) y reflejada en la URL.

## 18. Encabezado del sitio público

- Alto 64 px (mobile 56). Fijo, superficie `glass-header` (translúcida con desenfoque y reemplazo opaco), separador inferior `line-subtle`. Solo texto `fg` y `fg-accent` (contraste en el peor caso).
- Izquierda: espacio para el logotipo (provisionalmente, el nombre de la academia en texto `h4`; ver DV-01). Centro o derecha: navegación principal (enlaces de las secciones que tengan contenido). Derecha: "Ingresar" (secundario) o, con sesión, "Ir al campus" o "Ir a administración" según el rol.
- Página actual con `aria-current="page"`: texto `fg` 600, subrayado de 2 px `fg-accent` e ícono o chevron en `fg-accent`. Hover: subrayado de 1,5 px que se dibuja.
- Izquierda: "Academia de Ciberseguridad" (Geist 700) con punto final en `fg-accent`. Derecha: separador vertical `line`, "Ingresar" en variante clara del botón.
- Mobile y tablet: botón de menú (`aria-expanded`, `aria-controls`) que abre un panel a pantalla completa con la navegación en `h3`; el foco queda atrapado en el panel y Escape lo cierra.
- Contenido y menús desplegables del portal ampliado: `entornos-y-pantallas.md` §2.2. Panel móvil: `glass` a pantalla completa sobre `overlay`.

## 19. Barra lateral (campus y administración)

- Desktop: 248 px fija, fondo `canvas`, separador derecho `line`. Ítems de 40 px, ícono de 20 px más texto `label`. Activo: fondo `selected`, texto `fg-accent`, indicador izquierdo de 2 px `fg-accent`, `aria-current="page"`. Grupos con `overline`.
- Pie de la barra: usuario (avatar, nombre, rol) con menú (Mi perfil, Cerrar sesión).
- Contador de no leídos en "Mensajes": badge numérico con texto oculto ("3 sin leer").
- Tablet: colapsable a 64 px solo con íconos y tooltips; el estado se recuerda.
- Mobile: barra superior de 56 px con botón de menú que abre la barra como panel lateral.
- `<nav aria-label="Principal">`.

## 20. Migas de pan

`<nav aria-label="Ruta">` con `<ol>`. Separador "/" en `fg-muted` con `aria-hidden`. Última miga con `aria-current="page"` y sin enlace. Mobile: solo "← {nivel superior}". Se usan en administración, en las vistas internas del curso del campus y en **todas las páginas internas del portal** (todo lo que no sea la home): listados de segundo nivel (Programas / Diplomaturas y especializaciones), páginas de área, fichas de programa y de curso, perfiles docentes, páginas institucionales, detalle de publicaciones e inscripciones. En el portal se acompañan de datos estructurados `BreadcrumbList`.

## 21. Pestañas

- Patrón ARIA "tabs" (`tablist`, `tab`, `tabpanel`), flechas izquierda/derecha para moverse, activación manual con Enter si el panel carga datos.
- Estilo editorial: texto `label`, indicador inferior de 2 px `fg-accent` en la activa, separador `line` en todo el ancho. Sin pestañas tipo "píldora".
- Si cada pestaña es una URL distinta (p. ej., secciones del editor de curso), se implementan como navegación con `aria-current`, no como `tablist`.
- Mobile: desplazamiento horizontal con la pestaña activa visible.

## 22. Acordeón

Uso: preguntas frecuentes, módulos del curso.
- `<details>`/`<summary>` o `button` con `aria-expanded` y `aria-controls`. Fila con separador `line`, título `h4`, ícono de chevron que rota (sin rotación con movimiento reducido).
- Varios abiertos a la vez. El contenido no se oculta para buscadores en la FAQ (se renderiza en el servidor).

## 23. Temario del curso

Uso: campus (vista del curso y barra lateral de la lección) y ficha pública del curso (sin estados de avance).
- Módulos como acordeón; lecciones como lista ordenada con: número en `overline`, título, tipo (ícono + texto: Video, PDF, Documento, Presentación, Imagen, Enlace, Cuestionario), duración si existe.
- Estado de avance por lección en el campus: Sin iniciar (círculo vacío), En curso (círculo a medias, `fg-accent`), Completada (tilde `status-success-icon`). El estado se expone en texto oculto: "Completada".
- Lección actual: fondo `selected`, `aria-current="step"`.
- Encabezado de cada módulo: "3 de 5 lecciones completadas".
- No hay bloqueo secuencial de lecciones en Fase 1 (no figura en la Propuesta §04); no se diseñan candados de progreso.
- En la ficha pública solo se muestran títulos de módulos y lecciones; nunca enlaces a contenido restringido.

## 24. Menú desplegable

Patrón ARIA "menu button". `shadow-popover`, `radius-md`, ítems de 36 px, ancho mínimo 180 px. Fondo `raised`. Ítem destructivo en `status-danger-fg` y separado por una línea. Escape cierra y devuelve el foco al disparador.

## 25. Diálogo

- `<dialog>` modal nativo (`showModal`), con foco inicial en el primer control (o en el título si es informativo), foco atrapado, Escape cierra, foco devuelto al disparador al cerrar.
- Ancho 480 px (chico) o 640 px (mediano). `radius-lg`, `shadow-dialog`, fondo `overlay`. Título `h3` vinculado con `aria-labelledby`. Acciones abajo a la derecha (mobile: apiladas a ancho completo, primaria arriba).
- Mobile: hoja inferior a ancho completo con alto máximo del 90 % de la pantalla.
- Entrada: opacidad y desplazamiento de 8 px en `duration-slow`.

## 26. Diálogo de confirmación

Para acciones destructivas o de alto impacto: desactivar un usuario, despublicar un curso, eliminar una lección o un material, salir con cambios sin guardar, entregar un cuestionario.
- Título con la acción concreta ("¿Desactivar a {nombre}?"), texto con la consecuencia real, botón de peligro con el verbo ("Desactivar"), "Cancelar" como secundario con foco inicial.
- Entregar cuestionario: indica preguntas sin responder ("Quedan 2 preguntas sin responder") y usa botón primario, no de peligro.

## 27. Panel lateral

Para filtros en mobile y formularios secundarios de administración (p. ej., inscribir un alumno sin salir del listado). Desde la derecha, 400 px en desktop, ancho completo en mobile. Mismas reglas de foco que el diálogo.

## 28. Toast

- Confirmaciones breves de acciones exitosas ("Curso publicado", "Inscripción registrada"). Abajo a la derecha en desktop, abajo a ancho completo en mobile, por encima de la navegación inferior si la hubiera.
- `role="status"` (`aria-live="polite"`), duración mínima 6 s, se pausa con hover y foco, botón de cerrar. Permite una acción ("Ver curso") solo si existe de verdad.
- Los errores no se comunican solo con toast: van como alerta en línea en el contexto (persistente).
- Máximo 3 apilados.

## 29. Alerta en línea

Variantes: información, éxito, advertencia, error. Fondo `status-*-bg`, borde izquierdo de 2 px `status-*-icon`, ícono, título opcional `label`, texto `body-sm` `status-*-fg` o `fg`. Error de envío: `role="alert"`; las demás `role="status"` o estáticas. Puede incluir una acción ("Reintentar").

## 30. Badge de estado

- Texto `caption` 500, alto 22 px, padding 8 px, `radius-sm`, fondo `status-*-bg`, texto `status-*-fg`, punto o ícono de 12 px opcional. Siempre con texto; nunca solo un punto de color.
- Mapa de estados de Fase 1:

| Dominio | Estado | Variante |
|---|---|---|
| Curso | Borrador | Advertencia |
| Curso | Publicado | Éxito |
| Usuario | Activo | Éxito |
| Usuario | Inactivo | Neutro |
| Usuario | 2FA pendiente de configurar (administrativos) | Advertencia |
| Lección | Sin iniciar / En curso / Completada | Neutro / Información / Éxito |
| Curso del alumno | Sin iniciar / En curso / Completado | Neutro / Información / Éxito |
| Intento de cuestionario | Aprobado / No aprobado | Éxito / Error |
| Certificado (validación pública) | Válido / No encontrado | Éxito / Error |
| Mensaje | Sin leer | Información (más peso tipográfico en la fila) |
| Rol | Administrador / Docente / Alumno | Neutro (con texto) |
| Programa, publicación, convenio | Borrador / Publicado | Advertencia / Éxito |
| Autoridad, área | Oculta / Visible | Neutro / Éxito |
| Oferta (curso o programa) | Inscripción abierta / Inscripción cerrada | Éxito / Neutro |
| Solicitud de inscripción | Pendiente / Aprobada / Rechazada / Cancelada | Advertencia / Éxito / Error / Neutro |
| Convenio | Confirmado por la institución / Sin confirmar | Éxito / Advertencia |
| Cuenta de alumno (origen) | Registro público / Alta por administración | Neutro (con texto) |
| Historial (curso o programa) | En curso / Aprobado / Acceso finalizado | Información / Éxito / Neutro |

- Badge numérico (contadores): círculo mínimo 20 px, fondo `action`, texto `fg-on-action`, con texto oculto descriptivo.
- Sobre imágenes (tipo de programa en portada): chip `glass` con texto `fg` en `overline`.

## 31. Reproductor de video embebido

Uso: lecciones de video del campus, con Bunny Stream (Propuesta §04 y §08).
- Contenedor 16:9 (`aspect-video`), `radius-lg`, fondo `media`, ancho del contenido principal de la lección. El reproductor es el `iframe` oficial de Bunny Stream con el enlace firmado provisto por el servidor; no se construye un reproductor propio.
- `iframe` con `title="Video: {título de la lección}"`, `allow` y `allowfullscreen` según la documentación de Bunny; sin reproducción automática.
- Color de acento de los controles configurado en el panel de Bunny con `accent-400` (si el servicio lo permite; sobre el fondo negro del reproductor da 10,98:1 o más); los controles internos y su accesibilidad dependen del proveedor y se verifican en QA.
- Estados:
  - Carga: bloque `media` 16:9 con indicador de carga centrado y texto "Cargando video".
  - Error de enlace vencido o reproducción: bloque `media` con texto `night-50` y ícono, "No se pudo cargar el video." y botón "Volver a cargar" (pide un enlace nuevo al servidor). Sin detalles técnicos.
  - Video en procesamiento (recién subido): "El video se está procesando. Volvé a intentar en unos minutos." Solo visible para docentes y administradores en la vista previa.
- Debajo del reproductor: título de la lección (`h1` de la página), acciones "Marcar como completada" (si el avance no es automático; regla a definir por `architect` y `product-analyst`) y "Consultar al docente".
- Mobile: ancho completo de borde a borde, sin radio.

## 32. Lista de materiales

- Lista con separadores; cada ítem: ícono y etiqueta del tipo (PDF, Documento, Presentación, Imagen, Enlace externo), nombre, tamaño si existe, acción "Descargar" o "Abrir enlace".
- La descarga pide el enlace firmado al hacer clic (no se exponen URL permanentes); mientras tanto el botón queda en estado de carga. Error: alerta en línea junto al ítem "No se pudo generar la descarga. Reintentar".
- Imágenes: miniatura con `alt` cargado por el docente; si falta `alt`, el editor lo exige.

## 33. Barra de progreso

- Pista de 6 px, `radius-full`, `line`; relleno `action`; completo al 100 % en `status-success-icon`.
- Siempre con texto: "45 % completado" o "9 de 20 lecciones". Elemento `<progress>` nativo o `role="progressbar"` con `aria-valuenow`, `aria-valuemin`, `aria-valuemax` y `aria-label`.
- Variante de carga de archivo: indeterminada si no hay porcentaje (animación desactivada con movimiento reducido).

## 34. Temporizador de cuestionario

- Fijo en el encabezado del cuestionario (en mobile, barra superior fija). Formato `mm:ss` en `code` con `tabular-nums` y la etiqueta "Tiempo restante".
- Advertencia (fondo `warning-50`, texto `warning-700`) al quedar el 20 % o 5 minutos, lo que ocurra primero (umbral a confirmar). Anuncio `aria-live="assertive"` solo en los umbrales (5 min, 1 min), nunca cada segundo.
- WCAG 2.2.1: el tiempo límite es una regla de evaluación (excepción de "tiempo real" esencial). Se informa el límite antes de empezar; la extensión para usuarios que la necesiten queda como consulta a `product-analyst`.
- Al llegar a cero: el cuestionario se envía según la regla del servidor y se muestra el resultado.

## 35. Carga de archivos

- Zona de arrastre con `input type="file"` real y botón "Elegir archivo" (accesible por teclado). Tipos y tamaño máximo aceptados visibles antes de elegir.
- Por archivo: nombre, tamaño, barra de progreso, cancelar. Éxito: tilde y "Subido". Error: mensaje concreto ("El archivo supera 50 MB", "Formato no admitido") y "Reintentar".
- Video hacia Bunny Stream: estado adicional "Procesando en el servidor de video" hasta que esté disponible.

## 36. Estado vacío

- Bloque centrado en el área de contenido, sin ilustraciones: ícono de 24 px en `fg-muted`, título `h4`, texto `body` `fg-secondary` de una o dos líneas, y como máximo una acción real.
- Variantes: **primer uso** ("Todavía no hay cursos. Crear curso"), **sin resultados** ("No hay cursos que coincidan con la búsqueda. Limpiar filtros"), **sin acceso al contenido** ("Todavía no tenés cursos habilitados" con quién contactar, si existe esa vía).
- El texto dice qué pasa y qué se puede hacer; nunca culpa al usuario ni usa humor.

## 37. Skeleton

- Bloques `raised` (tema oscuro) o `sunken` (tema claro) con `radius-sm` que replican la estructura real (líneas de texto, miniaturas, filas). Brillo con desplazamiento de opacidad de 1,5 s; estático con movimiento reducido.
- El contenedor tiene `aria-busy="true"` y un texto oculto "Cargando {qué}".
- Solo cuando la carga supera ~300 ms (evitar destellos). Se usa con `loading.tsx` y `Suspense` de Next.js según `architect`.

## 38. Indicador de carga

Círculo de 16 / 20 / 24 px con trazo 2 px `currentColor`, rotación continua (con movimiento reducido: tres puntos estáticos o texto "Cargando"). Para acciones puntuales; las áreas de contenido usan skeleton.

## 39. Avatar

Círculo 32 / 40 / 96 px. Foto real con `alt` (nombre) o iniciales del nombre real (fondo `raised` o `sunken`, texto `fg-secondary`, Geist 700). Nunca fotos de stock. Si acompaña al nombre visible, `alt=""`.

## 40. Tarjeta de curso

Uso: catálogo público y "Mis cursos" del campus. Es la única tarjeta del sistema.
- Fondo `surface`, `shadow-card` (anillo `line`), `radius-lg`. Portada 16:9 arriba (o portada tipográfica si falta). Contenido: `overline` con categoría si existe, título `h4` (es el enlace; toda la tarjeta es clickeable vía pseudo-elemento, sin anidar enlaces), una línea de descripción, metadatos reales disponibles.
- Campus: agrega barra de progreso y acción "Continuar" / "Comenzar".
- Hover y foco: elevación de 4 px con `shadow-raised` y subrayado del título (300 ms `ease-out-quint`; sin desplazamiento con movimiento reducido). En el campus (tema claro), solo subrayado y anillo `line-strong`.
- Grilla: 1 columna en mobile, 2 en tablet, 3 en desktop (catálogo con filtros: 3 en `xl`, 2 en `lg`).

**Variante programa** (listados de programas, páginas de área, P-10):
- Misma estructura. `overline` con tipo y área ("DIPLOMATURA · PROTECCIÓN DE DATOS PERSONALES"; con varias áreas, la primera y "+1"). Título `h4`, resumen de una línea, metadatos en `font-mono` `caption` separados por " · " (cantidad de cursos, duración, modalidad: solo los cargados). Badge de oferta abajo (componente 30: "Inscripción abierta" / "Inscripción cerrada").
- Sin precios ni aranceles (Propuesta §12).

**Variante compacta** (grilla 2×2 del héroe, `home.md` H-01):
- Portada 4:3 `radius-md` con anillo `line` (1:1 en mobile). Portada tipográfica sobre `surface` si falta.
- Sobre la portada: chip `glass` con el tipo arriba a la izquierda y chip de duración en Geist Mono abajo a la izquierda (solo si existe). Debajo: título `h4` y docente o coordinación en `body-sm` `fg-secondary`. Sin ícono de reproducción.
- Hover y foco: elevación de 4 px; la primera tarjeta suma `shadow-glow`.

**Variante publicación** (`home.md` H-05):
- Imagen 16:9 si existe (sin imagen no hay portada simulada), badge de tipo (Noticia / Investigación), fecha en Geist Mono `caption`, título `h3` como enlace y resumen de dos líneas.

## 41. Indicador numérico

Uso: panel de administración (Propuesta §04, "indicadores generales") y reportes.
- Sin tarjeta: bloques en fila separados por líneas verticales `line`. Etiqueta `body-sm` `fg-secondary`, valor `h2` con `tabular-nums`, enlace opcional al listado que origina el número.
- Solo datos reales calculados. Valor cero real: "0". No aplicable o sin cálculo: "—" con explicación (`sistema-de-diseno.md` §12). Sin variaciones porcentuales ni gráficos en Fase 1 salvo que `product-analyst` los confirme.

## 42. Hilo de mensajes

Uso: mensajería alumno–docente y administrador–usuario (Propuesta §04, "Mensajería interna").
- Bandeja: lista de conversaciones con remitente, curso y lección asociados, primera línea, fecha relativa con fecha completa en `title` y `<time datetime>`. No leídas: título en 600 y badge "Sin leer".
- Conversación: mensajes en bloque continuo (no burbujas de chat), cada uno con autor, rol, fecha y texto; separador entre mensajes. Contexto arriba: curso y lección con enlace.
- Redacción: área de texto y botón "Enviar". Envío con estado de carga; error en línea conservando el texto escrito.
- No es chat en tiempo real (Fase 2). Sin adjuntos (Fase 2).
- Desktop: bandeja de 360 px y conversación a la derecha. Tablet y mobile: bandeja y conversación en pantallas separadas.

## 43. Tooltip

Texto `caption`, fondo `inverse`, texto `fg-inverse` (17,25:1 en tema oscuro; 18,34:1 en claro), `radius-sm`, `shadow-popover`. Aparece con hover y foco, se cierra con Escape, se puede pasar el puntero sobre él sin que desaparezca (WCAG 1.4.13). Solo información complementaria; nunca contenido esencial ni en mobile como único medio.

## 44. Encabezado de página

Para campus y administración: migas de pan (si aplica), `h1`, descripción opcional `body` `fg-secondary`, acciones de la página a la derecha (desktop) o debajo (mobile). Separador inferior `line` y 32 px antes del contenido.

## 45. Pie de página

Sitio público: fondo `canvas` con línea superior `line`, columnas de enlaces (secciones existentes, validación de certificados, páginas legales si existen), nombre de la academia con punto de acento y año. Columnas del portal ampliado en `home.md` H-12; en mobile, cada columna es un acordeón (componente 22). Campus y administración: sin pie, o una línea mínima con enlaces legales si existen.

## 46. Marco de dispositivo

Uso: captura del campus en un teléfono o una notebook en páginas informativas; la home usa el marco de vista (componente 50).
- Teléfono: proporción 9:19,5, `radius-xl`, borde de 1 px `line-strong` sobre `raised`, isla superior de 28 × 8 px, sombra `shadow-raised`. Notebook: pantalla 16:10 con `radius-lg` y base de 6 px `raised`.
- Dentro, la captura real en tema claro con `alt` que describe la pantalla. Leyenda `caption` `fg-muted` debajo: "Vista de la plataforma con datos de demostración."
- Sin captura aprobada, el componente no se renderiza.

## 47. Bloque de área

Uso: áreas de la home (`home.md` H-03, patrón "escuelas" del video) y, como variante de un solo elemento sin enlace, encabezado de la página de área (P-10b).
- Un único `<a>` que envuelve el bloque y su línea inferior; nombre accesible "{Área}, {n} programas".
- Bloque `surface` con `shadow-card`, `radius-lg`, proporción 4:3 (M 1:1). Arriba a la izquierda, índice "01" en Geist Mono `caption` `fg-muted`; abajo a la izquierda, nombre del área en Geist 700 `h2` (M `h3`) con tracking -0.03em; fondo con retícula de líneas `line-subtle`.
- Debajo del bloque: cantidad real de programas en `body-sm` `fg-secondary` y flecha de 16 px.
- Hover y foco: elevación de 4 px, `shadow-raised`, índice y flecha en `fg-accent`, subrayado del nombre que se dibuja. Sin cambio de fondo ni colores por área.
- Más de 6 áreas: fila con desplazamiento manual, ajuste por bloque y botones "Anterior" / "Siguiente" (con `aria-controls`); nunca automático.
- Un área oculta o sin oferta publicada no se renderiza.

## 48. Decisión sobre solicitud

Uso: aprobación y rechazo de solicitudes de inscripción en administración (AD-18).
- Barra de acciones en el detalle de una solicitud pendiente: "Aprobar" (primario) y "Rechazar" (peligro secundario). En solicitudes decididas no se muestra; en su lugar, badge de estado, autor y fecha de la decisión.
- Aprobar: diálogo de confirmación (componente 26, botón primario) que indica el efecto real: "Se inscribirá a {alumno} en {oferta}" y, para programas, la lista de cursos publicados que se inscriben y los que se omiten por inscripción existente.
- Rechazar: diálogo con área de texto "Motivo (opcional)" con ayuda "Se incluye en el correo al alumno", contador de caracteres si hay límite, y botón de peligro "Rechazar solicitud".
- Carga en el botón del diálogo; doble envío bloqueado. Éxito: el diálogo cierra, toast ("Solicitud aprobada" / "Solicitud rechazada") y el badge cambia.
- Conflicto (otra persona decidió antes): alerta en línea "Esta solicitud ya fue {aprobada|rechazada} por {nombre}." y la vista se actualiza; no se aplica la segunda decisión.
- Error: alerta en el diálogo conservando el motivo escrito.

---

## 49. Lista de filas con etiqueta

Uso: tipos de oferta y clases en vivo en la home (H-03, H-04) y fichas públicas.
- `dl` (o `ul` si no hay etiqueta) con línea `line` arriba y entre filas; padding vertical 20 px.
- Columna de etiqueta de 140 px (D y T): `overline` en Geist Mono, `fg-muted`. Columna de contenido: título `h4` `fg` y texto `body-sm` `fg-secondary`.
- Variante simple: sin etiqueta, solo texto `body` `fg` por fila (viñetas de H-06).
- Mobile: la etiqueta pasa arriba del título.
- Filas no interactivas salvo que contengan un enlace explícito.
- Variante enlazada (tipos de oferta en `home.md` H-03): cada fila es un enlace con título en Geist 700 `h2`, cantidad real en `caption` `fg-muted` y flecha que avanza 4 px; hover con subrayado que se dibuja y flecha en `fg-accent`.

## 50. Marco de vista

Uso: capturas de pantallas del campus en la home (H-02, dentro del selector, componente 51).
- Placa `data-theme="light"` (`surface` claro), `radius-lg`, `shadow-raised`. Barra superior de 40 px con `overline` del nombre de la vista en `fg` y ruta en Geist Mono `caption` `fg-muted` (por ejemplo, `/campus/…/leccion`), separada por `line`.
- Contenido: captura real con `alt`. Pie de 32 px con la leyenda "Vista de la plataforma con datos de demostración." en Geist Mono `caption` `fg-muted`.
- Sin captura aprobada, el componente no se renderiza. No se usan maquetas dibujadas que simulen datos.

## 51. Selector vertical con vista asociada

Uso: experiencia del campus en la home (`home.md` H-02, patrón de beneficios del video).
- Patrón ARIA "tabs" con `aria-orientation="vertical"`: flechas arriba/abajo, Inicio/Fin, activación manual con Enter o Espacio. El `tabpanel` contiene el marco de vista (componente 50) y el texto del ítem.
- Ítem inactivo: bloque `surface`, `shadow-card`, `radius-lg`, alto 64 px, `overline` en Geist Mono `fg-muted`. Hover: `overline` en `fg` y anillo `line-strong`.
- Ítem activo: bloque `raised`, alto según contenido, borde izquierdo de 2 px `fg-accent`, `overline` en `fg-accent` y titular `h3` en `fg`. Sin relleno de color de acento.
- Cambio de captura con fundido de 180 ms (inmediato con movimiento reducido). Sin rotación automática ni activación por desplazamiento.
- Tablet: `tablist` horizontal. Mobile: sin pestañas; ítems en secuencia con todo su contenido.

## Reglas transversales de accesibilidad

- Landmarks en cada layout: `header`, `nav` (con `aria-label` si hay más de uno), `main` (único), `footer`. `lang="es"` en el documento.
- Título de documento único y descriptivo por página ("Lección 4: Modelos de amenazas · {Curso} · Campus").
- Cambio de ruta en el cliente: el foco va al `h1` de la nueva página o se anuncia el título.
- Contenido dinámico (resultados, contadores, guardado) anunciado con regiones `aria-live` existentes desde la carga de la página.
- Todo componente funciona solo con teclado; ningún componente depende de hover.
- Arrastrar no es la única forma de hacer nada (WCAG 2.5.7): el reordenamiento de módulos y lecciones, si se implementa, tiene botones "Subir" / "Bajar".
- Mensajes de error: qué pasó y cómo seguir, sin códigos ni detalles internos.
