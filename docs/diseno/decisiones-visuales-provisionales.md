# Decisiones visuales provisionales

> Todas las decisiones de este registro son **provisionales**: se tomaron porque la academia todavía no entregó su identidad institucional (Propuesta §11, "Identidad de marca", y §13, "Identidad institucional"). Son reversibles por diseño: los componentes usan tokens semánticos, así que reemplazar un valor no exige rehacer pantallas.

Estados: **Vigente provisional** (se usa hasta que llegue el reemplazo) · **Requiere aprobación** (no se aplica hasta que el usuario lo apruebe) · **Abierta** (decisión del usuario).

| ID | Decisión | Por qué | Qué la reemplaza | Estado |
|---|---|---|---|---|
| DV-01 | Sin logotipo: el nombre de la academia se compone en texto (IBM Plex Sans 600, `h4`) en encabezado, autenticación, pie y certificado. Si tampoco hay nombre definitivo, en desarrollo se muestra `[PLACEHOLDER] Nombre de la academia`. | No hay logotipo ni nombre definitivo (Propuesta §13). Un logotipo inventado podría confundirse con la marca real. | Logotipo oficial en SVG (versiones horizontal, símbolo y monocromática para fondo oscuro) con su área de resguardo y tamaño mínimo. | Vigente provisional |
| DV-02 | Color de marca azul cobalto `#1F47B8` (hover `#193A96`), único color de acento. | El azul profundo se asocia a confianza institucional y tecnología, es sobrio en un contexto educativo y da 7,92:1 con blanco, lo que permite usarlo para texto, botones y foco sin variantes extra. Se evitó el verde "terminal" y el rojo por sus connotaciones de cliché y de error. | Color primario oficial. Se recalcula la escala `brand-*` (50, 300, 600, 700) y la tabla de contraste completa de `sistema-de-diseno.md` §3.4. Si el oficial no llega a 4,5:1 con blanco, se usa como acento de marca y se deriva un tono accesible para acciones. | Vigente provisional |
| DV-03 | Neutros fríos (escala tipo "slate") y superficie tinta `#0B1220`. | Neutros fríos refuerzan el tono técnico y combinan con el azul. La escala es conocida y sus contrastes son verificables. | Neutros de los lineamientos oficiales, si los define; si no, se ajusta la temperatura de los neutros para armonizar con el color oficial. | Vigente provisional |
| DV-04 | Solo modo claro en Fase 1. Tokens semánticos preparados para un modo oscuro posterior. | No está pedido en la Propuesta §04; duplicaría verificación de contraste y QA de todas las pantallas en un cronograma de 4 semanas. La superficie tinta ya cubre las bandas editoriales y el marco del video. | Decisión del usuario: incorporar modo oscuro (en Fase 1 como adicional o en Fase 2). | Abierta |
| DV-05 | Tipografías IBM Plex Sans e IBM Plex Mono (SIL OFL 1.1), autoalojadas con `next/font`. Alternativas evaluadas: Inter + JetBrains Mono (muy difundidas, menos carácter propio); Geist + Geist Mono (asociadas a la estética de Vercel); Source Sans 3 + Source Code Pro (más neutras, menos técnicas). | Familia con sans y mono del mismo sistema, carácter técnico e institucional, licencia libre y buen rendimiento en pantalla. Autoalojada: sin solicitudes a terceros en tiempo de ejecución. | Tipografías oficiales. Si son comerciales, se requiere la licencia web de la academia; si no hay licencia, se mantiene una libre afín. | Requiere aprobación (fuente externa) |
| DV-06 | Íconos Lucide (licencia ISC), trazo 1.5 px. | Set amplio, trazo uniforme y sobrio, usable como SVG individuales sin librería de UI. | Iconografía de los lineamientos oficiales, si la hubiera. Alternativa sin dependencia: copiar solo los SVG necesarios respetando la licencia. | Requiere aprobación (dependencia o assets de terceros) |
| DV-07 | Radios chicos (4, 6 y 8 px), sin sombras salvo capas flotantes, bordes de 1 px. | Dirección editorial pedida: sin exceso de tarjetas, sombras ni efectos. Radios chicos dan precisión técnica. | Lineamientos oficiales sobre formas, si existen. | Vigente provisional |
| DV-08 | Motivo gráfico único: retícula de líneas finas de bajo contraste, solo en la cabecera del sitio público y en el certificado. Sin fotografías de stock ni ilustraciones. | Aporta identidad técnica sin imágenes genéricas ni contenido ficticio. | Recursos gráficos oficiales (patrones, fotografía institucional real). | Vigente provisional |
| DV-09 | Modelo de certificado provisional: A4 horizontal, nombre de la academia en texto, titular, curso, fecha, código en Mono, enlace de validación y retícula. | El certificado lleva "la identidad de la academia" (Propuesta §04); hasta tenerla, solo se define la estructura. | Diseño final con logotipo, colores, firmas o sellos y los datos que la academia defina (Propuesta §13, "Certificados"). | Vigente provisional |
| DV-10 | Textos institucionales (titular de la portada, presentación, preguntas frecuentes) marcados `[PLACEHOLDER]` en desarrollo; no se publican. | `CLAUDE.md` §8 prohíbe presentar contenido ficticio como real; los contenidos los provee la academia (Propuesta §11). | Textos aprobados por la academia. | Vigente provisional |
| DV-11 | Tono de interfaz en español rioplatense con voseo ("Ingresá", "Revisá tu correo"). | La Propuesta está redactada para una institución argentina (Ley 25.326, Propuesta §09). | Guía de estilo o preferencia de tono de la academia (voseo, tuteo o impersonal). | Abierta |
| DV-12 | Información (`status-info`) comparte el tono de marca. | Paleta más corta y consistente. | Si el color oficial no es azul, se define un azul informativo propio con contraste verificado. | Vigente provisional |

## Qué no cambia aunque cambie la identidad

- Nombres semánticos de tokens y reglas de uso.
- Umbrales de contraste WCAG 2.2 AA y la obligación de recalcular cada par.
- Foco visible, tamaños de objetivo, escala de espaciado y retícula.
- Inventario de componentes, estados y patrones de cada entorno.
- Tratamiento de datos y contenidos faltantes.

## Procedimiento de reemplazo

1. Recibir los lineamientos oficiales (logotipo, colores, tipografías, usos).
2. `ux-ui` mapea cada valor oficial a los tokens existentes y recalcula la tabla de contraste.
3. Si un color oficial no cumple contraste en algún rol, se propone un tono derivado accesible y se pide aprobación.
4. `ux-ui` actualiza el archivo de tokens (cuando exista) y este registro; `frontend` no modifica componentes salvo desvíos detectados.
5. `qa-auditor` verifica contraste y regresiones visuales.
