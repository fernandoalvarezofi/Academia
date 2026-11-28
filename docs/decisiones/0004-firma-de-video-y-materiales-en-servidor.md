# 0004 — Firma de video y materiales en el servidor

Estado: **Aceptado** (ADR 0007)

## Contexto

La Propuesta §04 exige videos en Bunny Stream protegidos para que no se compartan fuera del campus y materiales con acceso restringido a alumnos inscriptos. La Propuesta §09 pide que materiales y videos restringidos se sirvan con enlaces firmados y temporales, y credenciales fuera del código. Las instrucciones del director agregan que un alumno no puede acceder a materiales de cursos en los que no está inscripto.

## Decisión

- **Video:** biblioteca de Bunny Stream por entorno con *token authentication* y dominios permitidos. El servidor verifica el acceso a la lección (inscripción activa y lección publicada, docente asignado o admin) y recién entonces calcula el token firmado con la clave de la biblioteca y una expiración corta. El navegador recibe solo la URL del reproductor ya firmada.
- **Carga de video:** el servidor crea el video en Bunny y firma la autorización de subida directa (TUS) desde el navegador; la clave de API no sale del servidor. Provisional, sujeto a aprobar `tus-js-client`; alternativa reversible: carga desde el panel de Bunny y registro del identificador.
- **Materiales:** bucket privado de Supabase Storage. El servidor verifica acceso y genera una URL firmada de pocos minutos por descarga. Las cargas usan URLs de subida firmadas tras autorizar, con validación de tipo y tamaño.
- Las URLs firmadas no se guardan en la base ni se cachean entre usuarios.
- Claves de Bunny y de Storage solo en variables de entorno de servidor.

## Alternativas consideradas

- **Videos públicos de Bunny con URL difícil de adivinar:** cualquiera con el enlace los ve; incumple §04 y §09.
- **Proxy del video a través de Vercel:** costo y latencia altos, límites de funciones; se pierde la entrega adaptable de la CDN.
- **Bucket público para materiales:** incumple el acceso restringido.
- **Firma en el cliente:** expone la clave de firma.

## Consecuencias

- Un enlace compartido deja de funcionar al expirar y solo en los dominios permitidos. No impide que un alumno autorizado grabe la pantalla; esa limitación es inherente a cualquier reproductor web.
- La Content Security Policy debe permitir el dominio del reproductor de Bunny.
- El servicio de acceso a lecciones es único y lo usan reproducción, descargas y progreso, con pruebas de caso permitido y denegado.
