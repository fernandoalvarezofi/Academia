# Puesta en marcha del aula virtual (Jitsi Meet autoalojado)

Decisión: ADR 0011 (`docs/decisiones/0011-aula-virtual-propia.md`). Esta guía la ejecuta quien administre el servidor de la academia.

## 1. Servidor

- Servidor virtual con Ubuntu 24.04 LTS, de 4 a 8 vCPU, de 8 a 16 GB de RAM y buena salida de red (1 Gbps). Clases de hasta 30 participantes: 4 vCPU y 8 GB. Hasta 80: 8 vCPU y 16 GB.
- Dominio propio apuntado al servidor con un registro A, por ejemplo `aula.tu-dominio`.
- Puertos abiertos: 80/tcp y 443/tcp (web), 10000/udp (audio y video).
- Docker y Docker Compose instalados.

## 2. Instalación

```bash
git clone https://github.com/jitsi/docker-jitsi-meet && cd docker-jitsi-meet
cp env.example .env
./gen-passwords.sh
mkdir -p ~/.jitsi-meet-cfg/{web,transcripts,prosody/config,prosody/prosody-plugins-custom,jicofo,jvb,jigasi,jibri}
```

Valores en `.env` (además de los generados):

```
PUBLIC_URL=https://aula.tu-dominio
ENABLE_LETSENCRYPT=1
LETSENCRYPT_DOMAIN=aula.tu-dominio
LETSENCRYPT_EMAIL=<correo técnico de la academia>
HTTP_PORT=80
HTTPS_PORT=443
JVB_ADVERTISE_IPS=<IP pública del servidor>

ENABLE_AUTH=1
AUTH_TYPE=jwt
JWT_APP_ID=<mismo valor que LIVE_ROOM_APP_ID>
JWT_APP_SECRET=<mismo valor que LIVE_ROOM_APP_SECRET, al menos 32 caracteres aleatorios>
JWT_ACCEPTED_ISSUERS=<LIVE_ROOM_APP_ID>
JWT_ACCEPTED_AUDIENCES=<LIVE_ROOM_APP_ID>
ENABLE_GUESTS=0
ENABLE_AUTO_OWNER=0
XMPP_MUC_MODULES=token_affiliation

ENABLE_PREJOIN_PAGE=1
ENABLE_WELCOME_PAGE=0
DISABLE_DEEP_LINKING=1
```

El secreto se genera con `openssl rand -hex 32`.

```bash
docker compose up -d
```

## 3. Conexión con la plataforma

En Vercel, variables de servidor (sensibles) del proyecto:

- `LIVE_ROOM_DOMAIN`: solo el nombre de host, por ejemplo `aula.tu-dominio`.
- `LIVE_ROOM_APP_ID`
- `LIVE_ROOM_APP_SECRET`

Después hay que volver a desplegar: las cabeceras de seguridad leen el dominio al compilar.

## 4. Verificación

1. Sin token, `https://aula.tu-dominio/cualquier-sala` tiene que rechazar el ingreso.
2. Un administrador con doble factor abre una lección «Clase en vivo» desde la administración, en «Abrir aula virtual», y entra como moderador.
3. Un alumno inscripto entra desde la lección con «Entrar al aula virtual», como participante y sin permisos de moderación.
4. Un alumno no inscripto que abre la URL del aula recibe «No encontramos esta página».
5. La consola del navegador no muestra bloqueos de CSP ni de `Permissions-Policy`.

Si en el paso 3 el alumno aparece como moderador, revisá que `ENABLE_AUTO_OWNER=0` y el módulo `token_affiliation` estén activos.

## 5. Mantenimiento

- Actualizar la imagen cada mes: `git pull && docker compose pull && docker compose up -d`.
- Rotar `JWT_APP_SECRET` y `LIVE_ROOM_APP_SECRET` juntos si se sospecha una filtración.
- Monitorear CPU y ancho de banda durante las primeras clases para ajustar el tamaño del servidor.
