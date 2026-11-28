# 0006 — Modelo de roles de la Fase 1

Estado: **Aceptado** (ADR 0007)

## Contexto

La Propuesta §07 define tres perfiles para la Fase 1 (administrador, que unifica superadministrador y administrador académico; docente; alumno) y anticipa coordinador, tutor y permisos configurables para la Fase 2. No se define si un mismo usuario puede tener más de un perfil.

## Decisión

- Un único rol por usuario, guardado en `profiles.role` como enum `user_role` (`admin`, `teacher`, `student`), con `student` por defecto.
- El acceso del docente a cada curso se determina por `course_teachers`, no por el rol solo.
- Solo un `admin` cambia roles; cada cambio se audita.
- Toda verificación de rol pasa por `src/shared/auth` y por funciones SQL auxiliares únicas, para que la Fase 2 cambie el mecanismo en un solo lugar.

## Alternativas consideradas

- **Tabla de roles múltiples por usuario (`user_roles`):** permite que un docente sea alumno de otro curso, pero complica políticas, navegación y redirecciones sin un requisito que lo pida.
- **Roles y permisos configurables desde ya:** es alcance de Fase 2 (Propuesta §04 Perfiles); sería una abstracción especulativa.

## Consecuencias

- Políticas RLS y navegación simples.
- Agregar coordinador y tutor es una ampliación no destructiva del enum. Permisos configurables requerirán una migración en dos pasos hacia tablas de roles y permisos.
- Si la institución necesita que un docente también curse como alumno, hace falta una cuenta separada o revisar esta decisión. **Pregunta abierta para el usuario.**
