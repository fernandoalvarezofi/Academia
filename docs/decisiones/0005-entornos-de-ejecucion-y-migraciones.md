# 0005 — Entornos de ejecución y estrategia de migraciones

Estado: **Aceptado** (ADR 0007)

## Contexto

La Propuesta §06 y §10 exige un entorno de pruebas separado de producción donde la institución aprueba cada etapa. `CLAUDE.md` §8 y §9 prohíben datos de prueba en producción, exigen migraciones versionadas en `supabase/migrations/` y reservan su aplicación al director con autorización del usuario. La Propuesta §11 pide que las cuentas de servicios estén a nombre de la institución.

## Decisión

- Tres entornos aislados:
  - **Local:** Supabase CLI con Docker y `seed.sql` ficticio.
  - **Prueba:** proyecto Supabase y biblioteca Bunny propios; Vercel con rama `staging` y dominio fijo; las vistas previas de PR apuntan a este entorno.
  - **Producción:** proyecto Supabase y biblioteca Bunny propios; Vercel con rama `main`.
- Variables de entorno distintas por entorno en Vercel, validadas al arrancar; `.env.example` sin valores.
- Migraciones de Supabase CLI, solo hacia adelante, nunca editadas una vez aplicadas; RLS en la misma migración que la tabla; cambios incompatibles en dos pasos (expandir y contraer) con autorización para el paso destructivo.
- Orden de aplicación local → prueba → producción, con tipos regenerados y versionados en el mismo cambio.
- Seeds solo en local (y datos de prueba controlados en el entorno de prueba); nunca en producción.

## Alternativas consideradas

- **Un único proyecto Supabase con esquemas por entorno:** mezcla Auth, Storage y claves; un error de prueba alcanza producción.
- **Supabase Branching:** automatiza bases por PR, pero suma costo y complejidad en Fase 1; reevaluable más adelante.
- **Cambios de esquema desde el panel de Supabase:** sin trazabilidad; prohibido por `CLAUDE.md` §9.

## Consecuencias

- La institución debe crear y costear al menos dos proyectos Supabase, dos bibliotecas Bunny y el proyecto de Vercel (Propuesta §11 y §12).
- Desarrollo local requiere Docker.
- La rama de trabajo actual (`master`) y la principal (`main`) deben alinearse con esta estrategia; lo confirma el director.
